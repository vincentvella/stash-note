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
import { forwardRef, useRef, useState } from "react";
import ToolbarPlugin, { ToolbarRef } from "./plugins/toolbar-plugin";
import InitialValuePlugin from "./plugins/initial-value-plugin";
import { ToolbarContext } from "./context/toolbar";
import { CheckListPlugin } from "@lexical/react/LexicalCheckListPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { HashtagPlugin } from "@lexical/react/LexicalHashtagPlugin";
import { $createCodeHighlightNode } from "@lexical/code";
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
import { $getSelection } from "lexical";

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

const Editor = forwardRef<
  ToolbarRef,
  Omit<EditorProps, "width" | "height" | "sync">
>(function RichTextEditor({ setEditorState, colorScheme, initialValue }, ref) {
  const charsSetWithShift = useRef<Record<string, boolean>>({});
  const [isLinkEditMode, setIsLinkEditMode] = useState<boolean>(false);
  const [editor] = useLexicalComposerContext();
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
              onKeyUp={(e) => {
                // Handles the cases where the user is writing code that isn't capitalized by default
                editor.update(() => {
                  const selection = $getSelection();
                  const nodes = selection?.getNodes();
                  const hasSingleNode = nodes?.length === 1;
                  if (hasSingleNode) {
                    const parent = selection?.getNodes()?.[0]?.getParent();
                    const isCodeBlock = parent?.getType() === "code";
                    const isSingleCharacter =
                      parent?.getTextContent().length === 1;
                    const firstNode = selection?._cachedNodes?.[0];
                    if (isCodeBlock && isSingleCharacter && firstNode) {
                      if (
                        !e.shiftKey &&
                        !charsSetWithShift.current[firstNode.__key]
                      ) {
                        const node = $createCodeHighlightNode(
                          parent?.getTextContent().toLowerCase(),
                        );
                        firstNode.replace(node);
                      } else {
                        charsSetWithShift.current[firstNode.__key] = true;
                      }
                    }
                  }
                });
              }}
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
