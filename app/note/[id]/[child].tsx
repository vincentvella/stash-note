import { useLocalSearchParams } from "expo-router";
import Note from "@/src/features/viewer/Note";

const ChildNoteViewer = () => {
  const { child } = useLocalSearchParams();
  return <Note key={child as string} id={child as string} />;
};

export default ChildNoteViewer;
