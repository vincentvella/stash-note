import { useGlobalSearchParams } from "expo-router";
import Note from "@/src/features/viewer/Note";

const NoteViewer = () => {
  const { id } = useGlobalSearchParams();
  return <Note id={id as string} />;
};

export default NoteViewer;
