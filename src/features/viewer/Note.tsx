import { Link } from "expo-router";
import { notes$ } from "@/src/db/SupaLegend";
import { ScrollView, Text, View } from "react-native";
import Markdown from "react-native-markdown-display";
import { observer } from "@legendapp/state/react";

type NoteProps = {
  id: string;
  preview?: boolean;
};

const Note = observer(({ id, preview = false }: NoteProps) => {
  const notes = notes$?.get() ?? {};
  const note = notes[id as string];
  const children = Object.values(notes).filter((note) => note.parent_id === id);
  if (!note) return null;
  return (
    <View className="flex-1">
      <Text className="text-neutral-50 text-2xl py-2">{note.title}</Text>
      <View className="flex-row bg-neutral-50 opacity-25 h-[1px]" />
      <ScrollView className="flex-1">
        {!preview &&
          children.map((child) => (
            <View key={child.id}>
              <Link push href={`note/${id}/${child.id}`}>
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
