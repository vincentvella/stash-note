import { convertToNote, deleteNote, notes$ } from "@/src/db/SupaLegend";
import { observer } from "@legendapp/state/react";
import { useEffect } from "react";

export const NoteNormalizer = observer(() => {
  const notes = notes$.get() ?? {};
  useEffect(() => {
    function recursivelyDeleteChildrenWithNoParent(parentId: string) {
      for (const id in notes) {
        const note = notes[id];
        if (note.parent_id === parentId) {
          console.log("deleting note", id);
          deleteNote(id);
          recursivelyDeleteChildrenWithNoParent(id);
        }
      }
    }

    for (const id in notes) {
      const note = notes[id];
      if (
        !note.id ||
        (!note.title && !note.text) ||
        (note.parent_id && !notes[note.parent_id])
      ) {
        console.log("deleting note", id);
        deleteNote(id);
        recursivelyDeleteChildrenWithNoParent(id);
        continue;
      }
      if (note.title && note.text && note.id) {
        convertToNote(id);
      }
    }
  }, []);

  return null;
});
