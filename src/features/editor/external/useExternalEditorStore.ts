import { create } from "zustand";
import { NonFunctionProperties } from "./external/types";

interface ExternalEditorState {
  isFormatting: boolean;
  isMetaMenuOpen: boolean;
  isSelectingLanguage: boolean;
  handleFormatting: () => void;
  handleNotFormatting: () => void;
  resetExternalEditorState: () => void;
  toggleMetaMenu: () => void;
  handleSelectingLanguage: () => void;
  handleSelectedLanguage: () => void;
}

const INITIAL_STATE: NonFunctionProperties<ExternalEditorState> = {
  isFormatting: false,
  isMetaMenuOpen: false,
  isSelectingLanguage: false,
};

export const useExternalEditorStore = create<ExternalEditorState>()((set) => ({
  ...INITIAL_STATE,
  handleFormatting: () => set({ isFormatting: true }),
  handleNotFormatting: () => set({ isFormatting: false }),
  resetExternalEditorState: () => set(INITIAL_STATE),
  toggleMetaMenu: () =>
    set((state) => ({ isMetaMenuOpen: !state.isMetaMenuOpen })),
  handleSelectingLanguage: () => set({ isSelectingLanguage: true }),
  handleSelectedLanguage: () => set({ isSelectingLanguage: false }),
}));
