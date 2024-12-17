"use dom";
import "./styles.css";
import "../../../global.css";

import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import {
  InitialConfigType,
  LexicalComposer,
} from "@lexical/react/LexicalComposer";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import ExampleTheme from "./theme";
import { cn } from "@/src/utilities/cn";
import { ColorScheme } from "@/src/hooks/theme/types";
import { forwardRef } from "react";
import ToolbarPlugin, { ToolbarRef } from "./plugins/toolbar-plugin";
import InitialValuePlugin from "./plugins/initial-value-plugin";

const placeholder = "Enter some text...";

type EditorProps = {
  setEditorState: (state: string) => void;
  colorScheme: ColorScheme;
  initialValue?: string;
  height: number;
  width: number;
};

const editorConfig: InitialConfigType = {
  namespace: "React.js Demo",
  nodes: [],
  // Handling of errors during update
  onError(error: Error) {
    throw error;
  },
  // The editor theme
  theme: ExampleTheme,
};

export default forwardRef<ToolbarRef, EditorProps>(function Editor(
  { setEditorState, colorScheme, initialValue, width, height },
  ref,
) {
  return (
    <div className={cn(colorScheme, "w-full")} style={{ height, width }}>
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
                    "resize-none relative outline-none",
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
              onChange={(editorState) => {
                setEditorState(JSON.stringify(editorState.toJSON()));
              }}
              ignoreHistoryMergeTagChange
              ignoreSelectionChange
            />
            <HistoryPlugin />
            <AutoFocusPlugin />
            <InitialValuePlugin initialValue={initialValue} />
          </div>
        </div>
      </LexicalComposer>
    </div>
  );
});
