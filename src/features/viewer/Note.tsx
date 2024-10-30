import { Link } from "expo-router";
import { notes$ } from "@/src/db/SupaLegend";
import { ScrollView, Text, View } from "react-native";
import Markdown from "react-native-markdown-display";
import { observer } from "@legendapp/state/react";

const Note = observer(({ id }: { id: string }) => {
  const notes = notes$?.get() ?? {};
  const note = notes[id as string];
  const children = Object.values(notes).filter((note) => note.parent_id === id);
  return (
    <View className="flex-1">
      <Text className="text-neutral-50 text-2xl py-2">{note.title}</Text>
      <View className="flex-row bg-neutral-50 opacity-25 h-[1px]" />
      <ScrollView className="flex-1">
        {children.map((child) => (
          <View key={child.id}>
            <Link href={`note/${id}/${child.id}`}>
              <Text className="text-neutral-50 text-2xl py-2 underline">
                {child.title}
              </Text>
            </Link>
          </View>
        ))}
        {note?.text && (
          <Markdown style={{ text: { color: "white" } }}>{note.text}</Markdown>
        )}
      </ScrollView>
    </View>
  );
});

export default Note;
