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
  CAN_REDO_COMMAND,
  CAN_UNDO_COMMAND,
  COMMAND_PRIORITY_CRITICAL,
  FORMAT_ELEMENT_COMMAND,
  FORMAT_TEXT_COMMAND,
  INDENT_CONTENT_COMMAND,
  LexicalCommand,
  LexicalEditor,
  NodeKey,
  OUTDENT_CONTENT_COMMAND,
  REDO_COMMAND,
  SELECTION_CHANGE_COMMAND,
  UNDO_COMMAND,
  createCommand,
} from "lexical";
import {
  $getSelectionStyleValueForProperty,
  // $isParentElementRTL,
  // $patchStyleText,
} from "@lexical/selection";
import {
  $isCodeNode,
  // CODE_LANGUAGE_FRIENDLY_NAME_MAP,
  CODE_LANGUAGE_MAP,
  // getLanguageFriendlyName,
} from "@lexical/code";
import {
  $isLinkNode,
  // TOGGLE_LINK_COMMAND
} from "@lexical/link";
import { $isListNode, ListNode } from "@lexical/list";
import { $isHeadingNode } from "@lexical/rich-text";
import {
  $findMatchingParent,
  $getNearestNodeOfType,
  // $isEditorIsNestedEditor,
  mergeRegister,
} from "@lexical/utils";
import { $isTableNode, $isTableSelection } from "@lexical/table";
import { forwardRef, useCallback, useEffect, useState } from "react";
import { DOMImperativeFactory, useDOMImperativeHandle } from "expo/dom";
import { getSelectedNode } from "../utils/getSelectedNode";
import { formatBulletList } from "../toolbar/utils";
import { blockTypeToBlockName, useToolbarState } from "../useToolbarState";

// export interface ImagePayload {
//   altText: string;
//   caption?: LexicalEditor;
//   height?: number;
//   key?: NodeKey;
//   maxWidth?: number;
//   showCaption?: boolean;
//   src: string;
//   width?: number;
//   captionsEnabled?: boolean;
// }

// type InsertImagePayload = Readonly<ImagePayload>;

// const INSERT_IMAGE_COMMAND: LexicalCommand<InsertImagePayload> = createCommand(
//   "INSERT_IMAGE_COMMAND",
// );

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

type ToolbarProps = {
  setIsLinkEditMode: (editable: boolean) => void;
};

export default forwardRef<ToolbarRef, ToolbarProps>(function ToolbarPlugin(
  { setIsLinkEditMode },
  ref,
) {
  const [editor] = useLexicalComposerContext();
  const [isEditable, setIsEditable] = useState(() => editor.isEditable());
  const [selectedElementKey, setSelectedElementKey] = useState<NodeKey | null>(
    null,
  );
  const set = useToolbarState((state) => state.set);
  const blockType = useToolbarState((state) => state.blockType);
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
    }),
    [blockType],
  );
  const $updateToolbar = useCallback(() => {
    const selection = $getSelection();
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
      const isLink = $isLineBreakNode(parent) || $isLinkNode(node);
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
          const type = parentList
            ? parentList.getListType()
            : element.getListType();

          set("blockType", type);
        } else {
          const type = $isHeadingNode(element)
            ? element.getTag()
            : element.getType();
          if (type in blockTypeToBlockName) {
            set("blockType", type as keyof typeof blockTypeToBlockName);
          }
          if ($isCodeNode(element)) {
            const language =
              element.getLanguage() as keyof typeof CODE_LANGUAGE_MAP;
            set(
              "codeLanguage",
              language ? CODE_LANGUAGE_MAP[language] || language : "",
            );
            return;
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
      set("isCode", selection.hasFormat("code"));
      set(
        "fontSize",
        $getSelectionStyleValueForProperty(selection, "font-size", "15px"),
      );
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

  // const applyStyleText = useCallback(
  //   (styles: Record<string, string>, skipHistoryStack?: boolean) => {
  //     activeEditor.update(
  //       () => {
  //         const selection = $getSelection();
  //         if (selection !== null) {
  //           $patchStyleText(selection, styles);
  //         }
  //       },
  //       skipHistoryStack ? { tag: "historic" } : {},
  //     );
  //   },
  //   [activeEditor],
  // );

  // const onFontColorSelect = useCallback(
  //   (value: string, skipHistoryStack: boolean) => {
  //     applyStyleText({ color: value }, skipHistoryStack);
  //   },
  //   [applyStyleText],
  // );

  // const onBgColorSelect = useCallback(
  //   (value: string, skipHistoryStack: boolean) => {
  //     applyStyleText({ "background-color": value }, skipHistoryStack);
  //   },
  //   [applyStyleText],
  // );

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
  // const onCodeLanguageSelect = useCallback(
  //   (value: string) => {
  //     activeEditor.update(() => {
  //       if (selectedElementKey !== null) {
  //         const node = $getNodeByKey(selectedElementKey);
  //         if ($isCodeNode(node)) {
  //           node.setLanguage(value);
  //         }
  //       }
  //     });
  //   },
  //   [activeEditor, selectedElementKey],
  // );
  // const insertGifOnClick = (payload: InsertImagePayload) => {
  //   activeEditor.dispatchCommand(INSERT_IMAGE_COMMAND, payload);
  // };

  return null;
});
