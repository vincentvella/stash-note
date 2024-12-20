import { create } from "zustand";
import { NonFunctionProperties } from "./toolbar/types";

interface ExternalEditorState {
  isFormatting: boolean;
  handleFormatting: () => void;
  handleNotFormatting: () => void;
  resetExternalEditorState: () => void;
}

const INITIAL_STATE: NonFunctionProperties<ExternalEditorState> = {
  isFormatting: false,
};

export const useExternalEditorStore = create<ExternalEditorState>()((set) => ({
  ...INITIAL_STATE,
  handleFormatting: () => set({ isFormatting: true }),
  handleNotFormatting: () => set({ isFormatting: false }),
  resetExternalEditorState: () => set(INITIAL_STATE),
}));
