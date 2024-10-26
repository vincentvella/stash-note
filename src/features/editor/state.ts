import { create } from "zustand";

interface EditorState {
  activeId: string | undefined;
  setActiveId: (id: string | undefined) => void;
  syncingTitle: boolean;
  setSyncingTitle: (syncing: boolean) => void;
  syncingText: boolean;
  setSyncingText: (syncing: boolean) => void;
}

export const useEditorStore = create<EditorState>()((set) => ({
  activeId: undefined,
  setActiveId: (id: string | undefined) => set({ activeId: id }),
  syncingTitle: false,
  setSyncingTitle: (syncing) => set({ syncingTitle: syncing }),
  syncingText: false,
  setSyncingText: (syncing) => set({ syncingText: syncing }),
}));
