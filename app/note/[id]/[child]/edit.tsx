import { notes$ } from "@/src/db/SupaLegend";
import Editor from "@/src/features/editor/editor";
import { useEditorStore } from "@/src/features/editor/state";
import { useLocalSearchParams } from "expo-router";
import { useEffect } from "react";

export default function Edit() {
  const { id, child } = useLocalSearchParams();
  const note = notes$?.get()?.[child as string];

  const setActiveId = useEditorStore((state) => state.setActiveId);
  const setParentId = useEditorStore((state) => state.setActiveParentId);

  useEffect(() => {
    setActiveId(child as string);
    setParentId(id as string);
    return () => {
      setActiveId(undefined);
      setParentId(undefined);
    };
  }, []);

  return (
    <Editor
      id={child as string}
      title={note?.title ?? undefined}
      text={note?.text ?? undefined}
    />
  );
}
