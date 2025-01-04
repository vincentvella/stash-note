/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 */
import "../styles.css";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  $getSelection,
  $isElementNode,
  $isLineBreakNode,
  $isRangeSelection,
  $isRootOrShadowRoot,
  $isTextNode,
  CAN_REDO_COMMAND,
  CAN_UNDO_COMMAND,
  COMMAND_PRIORITY_CRITICAL,
  FORMAT_ELEMENT_COMMAND,
  FORMAT_TEXT_COMMAND,
  INDENT_CONTENT_COMMAND,
  NodeKey,
  OUTDENT_CONTENT_COMMAND,
  REDO_COMMAND,
  SELECTION_CHANGE_COMMAND,
  UNDO_COMMAND,
} from "lexical";
import { $getSelectionStyleValueForProperty } from "@lexical/selection";
import { $isCodeNode } from "@lexical/code";
import { $isLinkNode, $toggleLink } from "@lexical/link";
import { $isListNode, ListNode, ListType } from "@lexical/list";
import { $isHeadingNode } from "@lexical/rich-text";
import {
  $findMatchingParent,
  $getNearestNodeOfType,
  mergeRegister,
} from "@lexical/utils";
import { $isTableNode, $isTableSelection } from "@lexical/table";
import { TOGGLE_LINK_COMMAND } from "@lexical/link";
import { forwardRef, useCallback, useEffect, useState } from "react";
import { DOMImperativeFactory, useDOMImperativeHandle } from "expo/dom";
import { getSelectedNode } from "../utils/getSelectedNode";
import { formatBulletList, formatCode, formatHeading } from "../external/utils";
import { blockTypeToBlockName, useToolbarState } from "../useToolbarState";
import { JSONValue } from "expo/build/dom/dom.types";

export interface ToolbarRef extends DOMImperativeFactory {
  undo: () => void;
  redo: () => void;
  bold: () => void;
  italic: () => void;
  underline: () => void;
  strikethrough: () => void;
  alignLeft: () => void;
  alignCenter: () => void;
  alignRight: () => void;
  justify: () => void;
  bulletedList: () => void;
}

type ToolbarProps = {};

export default forwardRef<ToolbarRef, ToolbarProps>(function ToolbarPlugin(
  {},
  ref,
) {
  const [editor] = useLexicalComposerContext();
  const [isEditable, setIsEditable] = useState(() => editor.isEditable());
  const [selectedElementKey, setSelectedElementKey] = useState<NodeKey | null>(
    null,
  );
  const set = useToolbarState((state) => state.set);
  const blockType = useToolbarState((state) => state.blockType);
  const isLink = useToolbarState((state) => state.isLink);
  useDOMImperativeHandle(
    ref,
    () => ({
      undo: () => editor.dispatchCommand(UNDO_COMMAND, undefined),
      redo: () => editor.dispatchCommand(REDO_COMMAND, undefined),
      bold: () => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "bold"),
      italic: () => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "italic"),
      underline: () => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "underline"),
      strikethrough: () =>
        editor.dispatchCommand(FORMAT_TEXT_COMMAND, "strikethrough"),
      alignLeft: () => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "left"),
      alignCenter: () =>
        editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "center"),
      alignRight: () => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "right"),
      justify: () => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "justify"),
      bulletedList: () => formatBulletList(editor, blockType),
      indent: () => editor.dispatchCommand(INDENT_CONTENT_COMMAND, undefined),
      outdent: () => editor.dispatchCommand(OUTDENT_CONTENT_COMMAND, undefined),
      h1: () => formatHeading(editor, blockType, "h1"),
      h2: () => formatHeading(editor, blockType, "h2"),
      h3: () => formatHeading(editor, blockType, "h3"),
      h4: () => formatHeading(editor, blockType, "h4"),
      h5: () => formatHeading(editor, blockType, "h5"),
      link: () => {
        editor.update(() => {
          if (isLink) {
            editor.dispatchCommand(TOGGLE_LINK_COMMAND, null);
            return;
          }
          const selection = $getSelection();
          if ($isRangeSelection(selection) && !selection.isCollapsed()) {
            editor.dispatchCommand(
              TOGGLE_LINK_COMMAND,
              selection.getTextContent(),
            );
          }
        });
      },
      setLink: (title: JSONValue, url: JSONValue) => {
        editor.update(() => {
          const selection = $getSelection();
          if (selection) {
            const node = selection.getNodes()[0].getParent();
            if ($isLinkNode(node)) {
              const textNode = node.getFirstChild();
              if ($isTextNode(textNode)) {
                textNode.setTextContent((title ?? url) as string);
              }
              node.setURL(url as string);
            }
          }
        });
      },
      clearFocusedLink: () => {
        set("focusedLink", null);
      },
      h6: () => formatHeading(editor, blockType, "h6"),
      code: () => formatCode(editor, blockType),
      setCodeLanguage: (language: JSONValue) => {
        editor.update(() => {
          const selection = $getSelection();
          if (selection !== null && typeof language === "string") {
            const node = selection.getNodes()[0];
            if ($isCodeNode(node)) {
              node.setLanguage(language);
              return;
            }
            const parent = node.getParent();
            if (parent !== null) {
              if ($isCodeNode(parent)) {
                parent.setLanguage(language);
              }
            }
          }
        });
      },
    }),
    [blockType, isLink],
  );
  const $updateToolbar = useCallback(() => {
    const selection = $getSelection();
    let type: ListType | string = "";
    if ($isRangeSelection(selection)) {
      set("isImageCaption", false);

      const anchorNode = selection.anchor.getNode();
      let element =
        anchorNode.getKey() === "root"
          ? anchorNode
          : $findMatchingParent(anchorNode, (e) => {
              const parent = e.getParent();
              return parent !== null && $isRootOrShadowRoot(parent);
            });

      if (element === null) {
        element = anchorNode.getTopLevelElementOrThrow();
      }

      const elementKey = element.getKey();
      const elementDOM = editor.getElementByKey(elementKey);

      // Update links
      const node = getSelectedNode(selection);
      const parent = node.getParent();
      const isLink =
        $isLineBreakNode(parent) || $isLinkNode(node) || $isLinkNode(parent);
      set("isLink", isLink);

      const tableNode = $findMatchingParent(node, $isTableNode);
      if ($isTableNode(tableNode)) {
        set("rootType", "table");
      } else {
        set("rootType", "root");
      }

      if (elementDOM !== null) {
        setSelectedElementKey(elementKey);
        if ($isListNode(element)) {
          const parentList = $getNearestNodeOfType<ListNode>(
            anchorNode,
            ListNode,
          );
          type = parentList ? parentList.getListType() : element.getListType();

          set("blockType", type as ListType);
        } else {
          type = $isHeadingNode(element) ? element.getTag() : element.getType();
          if (type in blockTypeToBlockName) {
            set("blockType", type as keyof typeof blockTypeToBlockName);
          }
          if ($isCodeNode(element)) {
            set("isCode", true);
          } else {
            set("isCode", false);
          }
        }
      }
      // Handle buttons
      set(
        "fontColor",
        $getSelectionStyleValueForProperty(selection, "color", "#000"),
      );
      set(
        "bgColor",
        $getSelectionStyleValueForProperty(
          selection,
          "background-color",
          "#fff",
        ),
      );
      set(
        "fontFamily",
        $getSelectionStyleValueForProperty(selection, "font-family", "Arial"),
      );
      let matchingParent;
      if ($isLinkNode(parent)) {
        // If node is a link, we need to fetch the parent paragraph node to set format
        matchingParent = $findMatchingParent(
          node,
          (parentNode) => $isElementNode(parentNode) && !parentNode.isInline(),
        );
      }

      // If matchingParent is a valid node, pass it's format type
      set(
        "elementFormat",
        $isElementNode(matchingParent)
          ? matchingParent.getFormatType()
          : $isElementNode(node)
            ? node.getFormatType()
            : parent?.getFormatType() || "left",
      );
    }
    if ($isRangeSelection(selection) || $isTableSelection(selection)) {
      // Update text format
      set("isBold", selection.hasFormat("bold"));
      set("isItalic", selection.hasFormat("italic"));
      set("isUnderline", selection.hasFormat("underline"));
      set("isStrikethrough", selection.hasFormat("strikethrough"));
      set("isSubscript", selection.hasFormat("subscript"));
      set("isSuperscript", selection.hasFormat("superscript"));
      set(
        "fontSize",
        $getSelectionStyleValueForProperty(selection, "font-size", "15px"),
      );
      set("isH1", type === "h1");
      set("isH2", type === "h2");
      set("isH3", type === "h3");
      set("isH4", type === "h4");
      set("isH5", type === "h5");
      set("isH6", type === "h6");
    }
  }, [editor, set]);

  useEffect(() => {
    return editor.registerCommand(
      SELECTION_CHANGE_COMMAND,
      (_payload) => {
        $updateToolbar();
        return false;
      },
      COMMAND_PRIORITY_CRITICAL,
    );
  }, [editor, $updateToolbar]);

  useEffect(() => {
    editor.getEditorState().read(() => {
      $updateToolbar();
    });
  }, [$updateToolbar]);

  useEffect(() => {
    return mergeRegister(
      editor.registerEditableListener((editable) => {
        setIsEditable(editable);
      }),
      editor.registerUpdateListener(({ editorState }) => {
        editorState.read(() => {
          $updateToolbar();
        });
      }),
      editor.registerCommand<boolean>(
        CAN_UNDO_COMMAND,
        (payload) => {
          set("canUndo", payload);
          return false;
        },
        COMMAND_PRIORITY_CRITICAL,
      ),
      editor.registerCommand<boolean>(
        CAN_REDO_COMMAND,
        (payload) => {
          set("canRedo", payload);
          return false;
        },
        COMMAND_PRIORITY_CRITICAL,
      ),
    );
  }, [$updateToolbar, editor]);

  // const insertLink = useCallback(() => {
  //   if (!toolbarState.isLink) {
  //     setIsLinkEditMode(true);
  //     activeEditor.dispatchCommand(
  //       TOGGLE_LINK_COMMAND,
  //       sanitizeUrl("https://"),
  //     );
  //   } else {
  //     setIsLinkEditMode(false);
  //     activeEditor.dispatchCommand(TOGGLE_LINK_COMMAND, null);
  //   }
  // }, [activeEditor, setIsLinkEditMode, toolbarState.isLink]);
  //
  // const insertGifOnClick = (payload: InsertImagePayload) => {
  //   activeEditor.dispatchCommand(INSERT_IMAGE_COMMAND, payload);
  // };

  return null;
});
