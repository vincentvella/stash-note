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
import { cn } from "@/src/utilities/cn";
import { ColorScheme } from "@/src/hooks/theme/types";
import { forwardRef, useState } from "react";
import ToolbarPlugin, { ToolbarRef } from "./plugins/toolbar-plugin";
import InitialValuePlugin from "./plugins/initial-value-plugin";
import { ToolbarContext } from "./context/toolbar";
import { CheckListPlugin } from "@lexical/react/LexicalCheckListPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { HashtagPlugin } from "@lexical/react/LexicalHashtagPlugin";
import { HorizontalRulePlugin } from "@lexical/react/LexicalHorizontalRulePlugin";
import { SelectionAlwaysOnDisplay } from "@lexical/react/LexicalSelectionAlwaysOnDisplay";
import { TablePlugin } from "@lexical/react/LexicalTablePlugin";
import { ClearEditorPlugin } from "@lexical/react/LexicalClearEditorPlugin";
import { ClickableLinkPlugin } from "@lexical/react/LexicalClickableLinkPlugin";
import theme from "./theme";
import { nodes } from "./nodes";
import { EditorState } from "./useToolbarState";
import { NonFunctionProperties } from "./toolbar/types";
import CodeHighlightPlugin from "./plugins/code-highlighting";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";

const placeholder = "Enter some text...";

type EditorProps = {
  setEditorState: (state: string) => void;
  colorScheme: ColorScheme;
  initialValue?: string;
  height: number;
  width: number;
  sync: (state: NonFunctionProperties<EditorState>) => void;
};

const editorConfig: InitialConfigType = {
  namespace: "React.js Demo",
  nodes,
  // Handling of errors during update
  onError(error: Error) {
    throw error;
  },
  // The editor theme
  theme,
};

function useLowerCase() {
  const [editor] = useLexicalComposerContext();
  const rootElement = editor.getRootElement();
  rootElement?.setAttribute("autocapitalize", "off");
}

const Editor = forwardRef<
  ToolbarRef,
  Omit<EditorProps, "width" | "height" | "sync">
>(function RichTextEditor({ setEditorState, colorScheme, initialValue }, ref) {
  const [isLinkEditMode, setIsLinkEditMode] = useState<boolean>(false);
  useLowerCase();
  return (
    <div>
      <ToolbarPlugin ref={ref} setIsLinkEditMode={setIsLinkEditMode} />
      <div className="relative m-1">
        <RichTextPlugin
          contentEditable={
            <ContentEditable
              autoComplete="off"
              ariaAutoComplete="none"
              autoCorrect="off"
              aria-autocomplete="none"
              autoCapitalize="none"
              spellCheck={false}
              aria-autocapitalize="none"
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
        <ListPlugin />
        <CheckListPlugin />
        <HistoryPlugin />
        <AutoFocusPlugin />
        <HashtagPlugin />
        <HorizontalRulePlugin />
        <SelectionAlwaysOnDisplay />
        <TablePlugin />
        <ClearEditorPlugin />
        <ClickableLinkPlugin />
        <CodeHighlightPlugin />
        <InitialValuePlugin initialValue={initialValue} />
      </div>
    </div>
  );
});

export default forwardRef<ToolbarRef, EditorProps>(function RichTextEditor(
  { setEditorState, colorScheme, initialValue, width, height, sync },
  ref,
) {
  return (
    <div className={cn(colorScheme, "w-full")} style={{ height, width }}>
      <LexicalComposer initialConfig={editorConfig}>
        <ToolbarContext sync={sync}>
          <Editor
            ref={ref}
            colorScheme={colorScheme}
            initialValue={initialValue}
            setEditorState={setEditorState}
          />
        </ToolbarContext>
      </LexicalComposer>
    </div>
  );
});
