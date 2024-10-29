import { useGlobalSearchParams } from "expo-router";
import { notes$ } from "@/src/db/SupaLegend";
import { Text, View } from "react-native";
import Markdown from "react-native-markdown-display";
import { observer } from "@legendapp/state/react";

const Preview = observer(() => {
  const { id } = useGlobalSearchParams();
  const notes = notes$?.get() ?? {};
  const note = notes[id as string];
  if (!note?.text) {
    return null;
  }
  return (
    <View>
      <Text className="text-neutral-50 text-2xl py-2">{note.title}</Text>
      <View className="flex-row bg-neutral-50 opacity-25 h-[1px]" />
      <Markdown style={{ text: { color: "white" } }}>{note.text}</Markdown>
    </View>
  );
});

export default Preview;
