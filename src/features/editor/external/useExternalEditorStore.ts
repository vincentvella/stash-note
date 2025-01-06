import { create } from "zustand";
import { NonFunctionProperties } from "./types";

interface ExternalEditorState {
  isFormatting: boolean;
  isMetaMenuOpen: boolean;
  isSelectingLanguage: boolean;
  isUploadingImage: boolean;
  isGifSelection: boolean;
  handleFormatting: () => void;
  handleNotFormatting: () => void;
  resetExternalEditorState: () => void;
  toggleMetaMenu: () => void;
  handleSelectingLanguage: () => void;
  handleSelectedLanguage: () => void;
  toggleUploadingImage: () => void;
  toggleGifSelection: () => void;
}

const INITIAL_STATE: NonFunctionProperties<ExternalEditorState> = {
  isFormatting: false,
  isMetaMenuOpen: false,
  isSelectingLanguage: false,
  isUploadingImage: false,
  isGifSelection: false,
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
  }),
);
