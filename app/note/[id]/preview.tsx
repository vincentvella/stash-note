import { useGlobalSearchParams } from "expo-router";
import { observer } from "@legendapp/state/react";
import Note from "@/src/features/viewer/Note";

const Preview = observer(() => {
  const { id } = useGlobalSearchParams();
  return <Note id={id as string} />;
});

export default Preview;
