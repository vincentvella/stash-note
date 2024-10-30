import { useGlobalSearchParams } from "expo-router";
import Note from "@/src/features/viewer/Note";

const ChildNoteViewer = () => {
  const { child } = useGlobalSearchParams();
  return <Note id={child as string} />;
};

export default ChildNoteViewer;
