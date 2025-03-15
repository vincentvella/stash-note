import { create } from "zustand";
import { NonFunctionProperties } from "./types";
import { AppState, BinaryFiles } from "@excalidraw/excalidraw/types/types";
import { ExcalidrawElement } from "@excalidraw/excalidraw/types/element/types";

type ExcalidrawData = {
  appState?: AppState;
  files?: BinaryFiles;
  elements?: readonly ExcalidrawElement[] | null | undefined;
};

interface ExternalEditorState {
  isFormatting: boolean;
  isMetaMenuOpen: boolean;
  isSelectingLanguage: boolean;
  isUploadingImage: boolean;
  isGifSelection: boolean;
  excalidrawData: ExcalidrawData;
  excalidrawNodeKey: string | undefined;
  handleFormatting: () => void;
  handleNotFormatting: () => void;
  resetExternalEditorState: () => void;
  toggleMetaMenu: () => void;
  handleSelectingLanguage: () => void;
  handleSelectedLanguage: () => void;
  toggleUploadingImage: () => void;
  toggleGifSelection: () => void;
  setExcalidrawData: (data: ExcalidrawData) => void;
  resetExcalidrawData: () => void;
  setExcalidrawNodeKey: (nodeKey: string | undefined) => void;
}

const INITIAL_EXCALIDRAW_DATA: ExcalidrawData = {
  appState: undefined,
  files: undefined,
  elements: undefined,
};

const INITIAL_STATE: NonFunctionProperties<ExternalEditorState> = {
  isFormatting: false,
  isMetaMenuOpen: false,
  isSelectingLanguage: false,
  isUploadingImage: false,
  isGifSelection: false,
  excalidrawData: INITIAL_EXCALIDRAW_DATA,
  excalidrawNodeKey: undefined,
};

export const useExternalEditorStore = create<ExternalEditorState>()(
  (set, get) => ({
    ...INITIAL_STATE,
    handleFormatting: () => set({ isFormatting: true }),
    handleNotFormatting: () => set({ isFormatting: false }),
    resetExternalEditorState: () => set(INITIAL_STATE),
    toggleMetaMenu: () =>
      set((state) => ({ isMetaMenuOpen: !state.isMetaMenuOpen })),
    handleSelectingLanguage: () => set({ isSelectingLanguage: true }),
    handleSelectedLanguage: () => set({ isSelectingLanguage: false }),
    toggleUploadingImage: () =>
      set({ isUploadingImage: !get().isUploadingImage }),
    toggleGifSelection: () => set({ isGifSelection: !get().isGifSelection }),
    setExcalidrawData: (excalidrawData) => set({ excalidrawData }),
    setExcalidrawNodeKey: (nodeKey) => set({ excalidrawNodeKey: nodeKey }),
    resetExcalidrawData: () =>
      set({
        excalidrawData: INITIAL_EXCALIDRAW_DATA,
        excalidrawNodeKey: undefined,
      }),
  }),
);
