import { notes$ } from "@/src/db/SupaLegend";
import Editor from "@/src/features/editor/editor";
import { useEditorStore } from "@/src/features/editor/state";
import { useGlobalSearchParams } from "expo-router";
import { useEffect } from "react";

export default function Edit() {
  const { id } = useGlobalSearchParams();
  const note = notes$?.get()?.[id as string];

  const setActiveId = useEditorStore((state) => state.setActiveId);

  useEffect(() => {
    setActiveId(id as string);
    return () => {
      setActiveId(undefined);
    };
  }, []);

  return (
    <Editor
      id={id as string}
      title={note?.title ?? undefined}
      text={note?.text ?? undefined}
    />
  );
}
