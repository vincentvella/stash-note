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
import { forwardRef, useRef } from "react";
import ToolbarPlugin, { ToolbarRef } from "./plugins/toolbar-plugin";
import { ToolbarSync } from "./toolbar-sync";
import { CheckListPlugin } from "@lexical/react/LexicalCheckListPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { HashtagPlugin } from "@lexical/react/LexicalHashtagPlugin";
import { HorizontalRulePlugin } from "@lexical/react/LexicalHorizontalRulePlugin";
import { SelectionAlwaysOnDisplay } from "@lexical/react/LexicalSelectionAlwaysOnDisplay";
import {
  AutoLinkPlugin,
  createLinkMatcherWithRegExp,
} from "@lexical/react/LexicalAutoLinkPlugin";
import { TablePlugin } from "@lexical/react/LexicalTablePlugin";
import { ClearEditorPlugin } from "@lexical/react/LexicalClearEditorPlugin";
import theme from "./constants/theme";
import { nodes } from "./constants/nodes";
import { EditorState } from "./useToolbarState";
import { NonFunctionProperties } from "./external/types";
import CodeHighlightPlugin from "./plugins/code-highlighting";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { ClickableLinkPlugin } from "./plugins/clickable-link-plugin";
import DraggableBlockPlugin from "./plugins/draggable/draggable-block-plugin";
import SynchronizedStatePlugin from "./plugins/synchronized-state-plugin";
import { useConsolePatch } from "./utils/useConsolePatch";
import { IS_DOM } from "expo/dom";
import ImagesPlugin from "./plugins/image-plugin";
import { CustomHandlerCtxProvider } from "./context/custom-event-ctx";

const URL_REGEX =
  /(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})/;

const EMAIL_REGEX =
  /(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))/;

const MATCHERS = [
  createLinkMatcherWithRegExp(URL_REGEX, (text) => {
    return text;
  }),
  createLinkMatcherWithRegExp(EMAIL_REGEX, (text) => {
    return `mailto:${text}`;
  }),
];

const placeholder = "Enter some text...";

type EditorProps = {
  setEditorState: (state: string) => void;
  colorScheme: ColorScheme;
  value?: string;
  lastUpdatedDevice: string | null;
  currentDeviceId: string;
  height: number;
  width: number;
  platform: string;
  sync: (state: NonFunctionProperties<EditorState>) => void;
  handleImageDelete: (url: string) => void;
  handleEditExcalidrawData: (nodeKey: string, data: string) => void;
  dom: import("expo/dom").DOMProps;
};

const editorConfig: InitialConfigType = {
  namespace: "StashNote",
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
  Omit<
    EditorProps,
    | "width"
    | "height"
    | "sync"
    | "handleImageDelete"
    | "handleEditExcalidrawData"
  >
>(function RichTextEditor(
  { setEditorState, colorScheme, value, lastUpdatedDevice, currentDeviceId },
  ref,
) {
  const anchorElem = useRef<HTMLDivElement>(null);
  useConsolePatch();
  useLowerCase();

  return (
    <div>
      <ToolbarPlugin ref={ref} />
      <div className="relative m-1" ref={anchorElem}>
        <RichTextPlugin
          contentEditable={
            <ContentEditable
              autoComplete="off"
              ariaAutoComplete="none"
              autoCorrect="off"
              aria-autocomplete="none"
              autoCapitalize="none"
              spellCheck={false}
              className={cn(
                "resize-none relative outline-none",
                colorScheme === "dark"
                  ? "text-white caret-white"
                  : "text-black caret-black",
                !IS_DOM && "pl-8",
              )}
              aria-placeholder={placeholder}
              placeholder={
                <div
                  className={cn(
                    "color-neutral-800 dark:color-neutral-300 overflow-hidden absolute top-0 left-1 select-none inline-block pointer-events-none",
                    !IS_DOM && "pl-8",
                  )}
                >
                  {placeholder}
                </div>
              }
            />
          }
          ErrorBoundary={LexicalErrorBoundary}
        />
        <OnChangePlugin
          onChange={(editorState, _, tags) => {
            if (!tags.has("sync") && !tags.has("initial")) {
              setEditorState(JSON.stringify(editorState.toJSON()));
            }
          }}
          ignoreHistoryMergeTagChange
          ignoreSelectionChange
        />
        <ListPlugin />
        <CheckListPlugin />
        <AutoFocusPlugin />
        <AutoLinkPlugin matchers={MATCHERS} />
        <HashtagPlugin />
        <HorizontalRulePlugin />
        <SelectionAlwaysOnDisplay />
        <TablePlugin />
        <ClearEditorPlugin />
        <ImagesPlugin />
        <ClickableLinkPlugin />
        {!IS_DOM && (
          <DraggableBlockPlugin
            anchorElem={anchorElem.current ?? document.body}
          />
        )}
        <LinkPlugin />
        <CodeHighlightPlugin />
        <SynchronizedStatePlugin
          value={value}
          lastUpdatedDevice={lastUpdatedDevice}
          currentDeviceId={currentDeviceId}
        />
      </div>
    </div>
  );
});

const LexicalEditor = forwardRef<ToolbarRef, EditorProps>(
  function RichTextEditor(
    {
      width,
      height,
      sync,
      colorScheme,
      handleImageDelete,
      handleEditExcalidrawData,
      ...props
    },
    ref,
  ) {
    return (
      <div
        className={cn(
          colorScheme,
          "w-full h-full",
          !IS_DOM && "overflow-scroll",
        )}
        style={{ height, width }}
      >
        <CustomHandlerCtxProvider
          handleImageDelete={handleImageDelete}
          handleEditExcalidrawData={handleEditExcalidrawData}
        >
          <LexicalComposer initialConfig={editorConfig}>
            <ToolbarSync sync={sync} />
            <Editor ref={ref} {...props} colorScheme={colorScheme} />
          </LexicalComposer>
        </CustomHandlerCtxProvider>
      </div>
    );
  },
);

LexicalEditor.displayName = "LexicalEditor";

export default LexicalEditor;
