import { createDraft } from "@/src/db/SupaLegend";
import { useEditorStore } from "@/src/features/editor/state";
import Note from "@/src/features/viewer/Note";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";

export default function NewChild() {
  const { id } = useLocalSearchParams();
  const [childId, setChildId] = useState<string | undefined>();

  const setActiveId = useEditorStore((state) => state.setActiveId);

  useEffect(() => {
    const draftId = createDraft(id as string);
    setChildId(draftId);
    setActiveId(draftId);
    return () => {
      setActiveId(undefined);
    };
  }, []);

  if (!childId) return null;

  return <Note id={childId as string} />;
}
