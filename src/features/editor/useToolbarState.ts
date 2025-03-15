import { create } from "zustand";
import { ElementFormatType } from "lexical";
import { NonFunctionProperties } from "./external/types";
import { Platform } from "react-native";

export const MIN_ALLOWED_FONT_SIZE = 8;
export const MAX_ALLOWED_FONT_SIZE = 72;
export const DEFAULT_FONT_SIZE = 15;

export const blockTypeToBlockName = {
  bullet: "Bulleted List",
  check: "Check List",
  code: "Code Block",
  h1: "Heading 1",
  h2: "Heading 2",
  h3: "Heading 3",
  h4: "Heading 4",
  h5: "Heading 5",
  h6: "Heading 6",
  number: "Numbered List",
  paragraph: "Normal",
  quote: "Quote",
};

type SetterFunction = <T extends keyof EditorState>(
  key: T,
  value: EditorState[T],
) => void;
type SyncFunction = (state: NonFunctionProperties<EditorState>) => void;

export interface EditorState {
  isBold: boolean;
  isCode: boolean;
  isImageCaption: boolean;
  isItalic: boolean;
  isLink: boolean;
  isRTL: boolean;
  isStrikethrough: boolean;
  isSubscript: boolean;
  isSuperscript: boolean;
  isUnderline: boolean;
  isLowercase: boolean;
  isUppercase: boolean;
  isCapitalize: boolean;
  rootType: "root" | "table";
  blockType: keyof typeof blockTypeToBlockName;
  canRedo: boolean;
  canUndo: boolean;
  elementFormat: ElementFormatType;
  focusedLink: { url: string; textContent: string } | null;
  fontColor: string;
  fontFamily: string;
  fontSize: string;
  fontSizeInputValue: string;
  bgColor: string;
  isH1: boolean;
  isH2: boolean;
  isH3: boolean;
  isH4: boolean;
  isH5: boolean;
  isH6: boolean;
  isModifyingExcalidraw: boolean;
  set: SetterFunction;
  syncAll: SyncFunction;
  reset: () => void;
}

const INITIAL_TOOLBAR_STATE: NonFunctionProperties<EditorState> = {
  bgColor: "#fff",
  blockType: "paragraph",
  canRedo: false,
  canUndo: false,
  elementFormat: "left",
  fontColor: "#000",
  fontFamily: "Arial",
  // Current font size in px
  fontSize: `${DEFAULT_FONT_SIZE}px`,
  focusedLink: null,
  // Font size input value - for controlled input
  fontSizeInputValue: `${DEFAULT_FONT_SIZE}`,
  isBold: false,
  isCode: false,
  isImageCaption: false,
  isItalic: false,
  isLink: false,
  isRTL: false,
  isStrikethrough: false,
  isSubscript: false,
  isSuperscript: false,
  isUnderline: false,
  isLowercase: false,
  isUppercase: false,
  isCapitalize: false,
  isH1: false,
  isH2: false,
  isH3: false,
  isH4: false,
  isH5: false,
  isH6: false,
  isModifyingExcalidraw: false,
  rootType: "root",
};

export const useToolbarState = create<EditorState>()((set) => ({
  ...INITIAL_TOOLBAR_STATE,
  set: (key, value) => {
    set({ [key]: value });
  },
  syncAll: (state) => {
    console.log("syncing all...");
    // Only need to sync when used within a webview
    if (Platform.OS === "ios" || Platform.OS === "android") {
      set(state);
    }
  },
  reset: () => set(INITIAL_TOOLBAR_STATE),
}));
