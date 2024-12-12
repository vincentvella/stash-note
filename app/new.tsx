import { createDraft } from "@/src/db/SupaLegend";
import { useEditorStore } from "@/src/features/editor/state";
import Note from "@/src/features/viewer/Note";
import { useEffect, useState } from "react";

export default function New() {
  const [id, setId] = useState<string | undefined>();
  const setActiveId = useEditorStore((state) => state.setActiveId);

  useEffect(() => {
    const draftId = createDraft();
    setId(draftId);
    setActiveId(draftId);
    return () => {
      setActiveId(undefined);
    };
  }, []);

  return <Note id={id as string} />;
}
