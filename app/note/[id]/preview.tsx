import { useLocalSearchParams } from "expo-router";
import Note from "@/src/features/viewer/Note";

const Preview = () => {
  const { id } = useLocalSearchParams();
  return <Note id={id as string} preview />;
};

export default Preview;
