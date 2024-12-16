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
  FORMAT_ELEMENT_COMMAND,
  FORMAT_TEXT_COMMAND,
  REDO_COMMAND,
  UNDO_COMMAND,
} from "lexical";
import { forwardRef } from "react";
import { DOMImperativeFactory, useDOMImperativeHandle } from "expo/dom";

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
}

export default forwardRef<ToolbarRef, {}>(function ToolbarPlugin(_, ref) {
  const [editor] = useLexicalComposerContext();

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
    }),
    [],
  );

  return null;
});
