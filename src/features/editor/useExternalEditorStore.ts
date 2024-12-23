import { create } from "zustand";
import { NonFunctionProperties } from "./toolbar/types";

interface ExternalEditorState {
  isFormatting: boolean;
  isMetaMenuOpen: boolean;
  handleFormatting: () => void;
  handleNotFormatting: () => void;
  resetExternalEditorState: () => void;
  toggleMetaMenu: () => void;
}

const INITIAL_STATE: NonFunctionProperties<ExternalEditorState> = {
  isFormatting: false,
  isMetaMenuOpen: false,
};

export const useExternalEditorStore = create<ExternalEditorState>()((set) => ({
  ...INITIAL_STATE,
  handleFormatting: () => set({ isFormatting: true }),
  handleNotFormatting: () => set({ isFormatting: false }),
  resetExternalEditorState: () => set(INITIAL_STATE),
  toggleMetaMenu: () =>
    set((state) => ({ isMetaMenuOpen: !state.isMetaMenuOpen })),
}));
