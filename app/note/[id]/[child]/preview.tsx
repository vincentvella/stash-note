import { useLocalSearchParams } from "expo-router";
import Note from "@/src/features/viewer/Note";

const Preview = () => {
  const { child } = useLocalSearchParams();
  return <Note id={child as string} preview />;
};

export default Preview;
