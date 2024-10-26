import { useGlobalSearchParams } from "expo-router";
import { deleteNote, notes$ } from "@/src/db/SupaLegend";
import { View } from "react-native";
import Markdown from "react-native-markdown-display";
import { observer } from "@legendapp/state/react";
import Button from "@/src/features/core/button";

const Preview = observer(() => {
  const { id } = useGlobalSearchParams();
  const notes = notes$?.get() ?? {};
  console.log(notes);
  const note = notes[id as string];
  console.log(note);
  if (!note) {
    return null;
  }
  return (
    <View>
      <Button
        title="Delete"
        onPress={() => {
          deleteNote(note.id);
        }}
      />
      <Markdown style={{ text: { color: "white" } }}>{note.text}</Markdown>
    </View>
  );
});

export default Preview;
