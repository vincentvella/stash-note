import { createDraft } from "@/src/db/SupaLegend";
import Editor from "@/src/features/editor/editor";
import { useEditorStore } from "@/src/features/editor/state";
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

  return <Editor id={id} />;
}
