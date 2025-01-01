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
import { forwardRef, useEffect, useRef } from "react";
import ToolbarPlugin, { ToolbarRef } from "./plugins/toolbar-plugin";
import InitialValuePlugin from "./plugins/initial-value-plugin";
import { ToolbarContext } from "./context/toolbar";
import { CheckListPlugin } from "@lexical/react/LexicalCheckListPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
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
import theme from "./theme";
import { nodes } from "./nodes";
import { EditorState } from "./useToolbarState";
import { NonFunctionProperties } from "./toolbar/types";
import CodeHighlightPlugin from "./plugins/code-highlighting";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { ClickableLinkPlugin } from "./plugins/clickable-link-plugin";
import DraggableBlockPlugin from "./plugins/draggable/draggable-block-plugin";

declare global {
  interface Window {
    ReactNativeWebView: {
      postMessage: (message: string) => void;
    };
  }
}

const consoleLog = (type: string, ...log: unknown[]) => {
  var seen: unknown[] = [];
  window.ReactNativeWebView.postMessage(
    JSON.stringify(
      [{ type: "Console", data: { level: type } }, ...log],
      function (key, val) {
        if (val != null && typeof val == "object") {
          if (seen.indexOf(val) >= 0) {
            return;
          }
          seen.push(val);
        }
        return val;
      },
    ),
  );
};

console = {
  ...console,
  log: (...log) => consoleLog("log", ...log),
  debug: (...log) => consoleLog("debug", ...log),
  info: (...log) => consoleLog("info", ...log),
  warn: (...log) => consoleLog("warn", ...log),
  error: (...log) => consoleLog("error", ...log),
};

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
  initialValue?: string;
  height: number;
  width: number;
  sync: (state: NonFunctionProperties<EditorState>) => void;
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

function touchHandler(event: any) {
  var touch = event.changedTouches[0];

  var simulatedEvent = document.createEvent("MouseEvent");
  simulatedEvent.initMouseEvent(
    {
      touchstart: "mousedown",
      touchmove: "mousemove",
      touchend: "mouseup",
    }[event.type as string] as string,
    true,
    true,
    window,
    1,
    touch.screenX,
    touch.screenY,
    touch.clientX,
    touch.clientY,
    false,
    false,
    false,
    false,
    0,
    null,
  );

  touch.target.dispatchEvent(simulatedEvent);
  event.preventDefault();
}

const Editor = forwardRef<
  ToolbarRef,
  Omit<EditorProps, "width" | "height" | "sync">
>(function RichTextEditor({ setEditorState, colorScheme, initialValue }, ref) {
  const anchorElem = useRef<HTMLDivElement>(null);
  useLowerCase();

  useEffect(() => {
    document.addEventListener("touchstart", touchHandler, true);
    document.addEventListener("touchmove", touchHandler, true);
    document.addEventListener("touchend", touchHandler, true);
    document.addEventListener("touchcancel", touchHandler, true);
  }, []);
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
                "resize-none relative outline-none ml-8",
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
        <AutoLinkPlugin matchers={MATCHERS} />
        <HashtagPlugin />
        <HorizontalRulePlugin />
        <SelectionAlwaysOnDisplay />
        <TablePlugin />
        <ClearEditorPlugin />
        <ClickableLinkPlugin />
        {anchorElem.current && (
          <DraggableBlockPlugin anchorElem={anchorElem.current} />
        )}
        <LinkPlugin />
        <CodeHighlightPlugin />
        <InitialValuePlugin initialValue={initialValue} />
      </div>
    </div>
  );
});

export default forwardRef<ToolbarRef, EditorProps>(function RichTextEditor(
  { width, height, sync, colorScheme, ...props },
  ref,
) {
  return (
    <div className={cn(colorScheme, "w-full")} style={{ height, width }}>
      <LexicalComposer initialConfig={editorConfig}>
        <ToolbarContext sync={sync}>
          <Editor ref={ref} {...props} colorScheme={colorScheme} />
        </ToolbarContext>
      </LexicalComposer>
    </div>
  );
});
