"use dom";
import "./styles.css";
import "../../../global.css";

import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import ExampleTheme from "./theme";
import { $getRoot } from "lexical";
import { cn } from "@/src/utilities/cn";
import { ColorScheme } from "@/src/hooks/theme/types";
import { forwardRef } from "react";
import ToolbarPlugin, { ToolbarRef } from "./plugins/toolbar-plugin";

const placeholder = "Enter some rich text...";

const editorConfig = {
  namespace: "React.js Demo",
  nodes: [],
  // Handling of errors during update
  onError(error: Error) {
    throw error;
  },
  // The editor theme
  theme: ExampleTheme,
};

type EditorProps = {
  setPlainText: React.Dispatch<React.SetStateAction<string>>;
  setEditorState: React.Dispatch<React.SetStateAction<string | null>>;
  colorScheme: ColorScheme;
};

export default forwardRef<ToolbarRef, EditorProps>(function Editor(
  { setPlainText, setEditorState, colorScheme },
  ref,
) {
  return (
    <div
      className={cn(colorScheme, "w-full")}
      spellCheck={false}
      autoCorrect="off"
      aria-autocomplete="none"
    >
      <LexicalComposer initialConfig={editorConfig}>
        <div>
          <ToolbarPlugin ref={ref} />
          <div className="relative">
            <RichTextPlugin
              contentEditable={
                <ContentEditable
                  autoComplete="off"
                  autoCorrect="off"
                  aria-autocomplete="none"
                  spellCheck={false}
                  className={cn(
                    "min-h-64 resize-none relative outline-none",
                    colorScheme === "dark"
                      ? "text-white caret-white"
                      : "text-black caret-black",
                  )}
                  aria-placeholder={placeholder}
                  placeholder={
                    <div className="color-neutral-800 dark:color-neutral-300 overflow-hidden absolute top-0 left-1 select-none inline-block pointer-events-none">
                      {placeholder}
                    </div>
                  }
                />
              }
              ErrorBoundary={LexicalErrorBoundary}
            />
            <OnChangePlugin
              onChange={(editorState, editor, tags) => {
                editorState.read(() => {
                  const root = $getRoot();
                  const textContent = root.getTextContent();
                  setPlainText(textContent);
                });
                setEditorState(JSON.stringify(editorState.toJSON()));
              }}
              ignoreHistoryMergeTagChange
              ignoreSelectionChange
            />
            <HistoryPlugin />
            <AutoFocusPlugin />
          </div>
        </div>
      </LexicalComposer>
    </div>
  );
});
