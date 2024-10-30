import { createDraft, notes$ } from "@/src/db/SupaLegend";
import Editor from "@/src/features/editor/editor";
import { useEditorStore } from "@/src/features/editor/state";
import { useGlobalSearchParams } from "expo-router";
import { useEffect, useState } from "react";

export default function Edit() {
  const { id } = useGlobalSearchParams();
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

  return <Editor id={childId as string} parentId={id as string} />;
}
