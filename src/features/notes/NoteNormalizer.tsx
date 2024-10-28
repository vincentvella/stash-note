import { convertToNote, deleteNote, notes$ } from "@/src/db/SupaLegend";
import { observer } from "@legendapp/state/react";
import { useEffect } from "react";

export const NoteNormalizer = observer(() => {
  const notes = notes$.get() ?? {};
  useEffect(() => {
    for (const id in notes) {
      const note = notes[id];
      if (!note.id || (!note.title && !note.text)) {
        deleteNote(id);
      }
      if (note.title && note.text && note.id) {
        convertToNote(id);
      }
    }
  }, []);
  return null;
});
