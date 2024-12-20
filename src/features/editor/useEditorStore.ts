import { create } from "zustand";

interface EditorState {
  activeId: string | undefined;
  setActiveId: (id: string | undefined) => void;
  activeParentId: string | undefined;
  setActiveParentId: (id: string | undefined) => void;
  editingTitle: boolean;
  setEditingTitle: () => void;
  onTitleBlur: () => void;
  syncingTitle: boolean;
  setSyncingTitle: (syncing: boolean) => void;
  syncingText: boolean;
  setSyncingText: (syncing: boolean) => void;
  isEditing: () => boolean;
  onLeaveEditor: () => void;
}

export const useEditorStore = create<EditorState>()((set, get) => ({
  activeId: undefined,
  setActiveId: (id: string | undefined) => set({ activeId: id }),
  activeParentId: undefined,
  setActiveParentId: (id: string | undefined) => set({ activeParentId: id }),
  editingTitle: false,
  setEditingTitle: () => set({ editingTitle: true }),
  onTitleBlur: () => set({ editingTitle: false }),
  syncingTitle: false,
  setSyncingTitle: (syncing) => set({ syncingTitle: syncing }),
  syncingText: false,
  setSyncingText: (syncing) => set({ syncingText: syncing }),
  isEditing: () => get().editingTitle,
  onLeaveEditor: () => set({ editingTitle: false }),
}));
