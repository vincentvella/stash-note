import { createDraft } from "@/src/db/SupaLegend";
import Editor from "@/src/features/editor/editor";
import { useEditorStore } from "@/src/features/editor/state";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";

export default function Edit() {
  const { id } = useLocalSearchParams();
  const [childId, setChildId] = useState<string | undefined>();

  const setActiveId = useEditorStore((state) => state.setActiveId);

  useEffect(() => {
    const draftId = createDraft(id as string);
    console.log({ draftId, id });
    setChildId(draftId);
    setActiveId(draftId);
    return () => {
      setActiveId(undefined);
    };
  }, []);

  if (!childId) return null;

  return <Editor id={childId as string} />;
}
