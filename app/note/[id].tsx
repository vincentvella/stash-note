import { useLocalSearchParams } from "expo-router";
import Note from "@/src/features/viewer/Note";

const NoteViewer = () => {
  const { id } = useLocalSearchParams();
  return <Note key={id as string} id={id as string} />;
};

export default NoteViewer;
