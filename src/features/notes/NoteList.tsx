import { Tables } from "@/src/db/database.types";
import Icon from "@expo/vector-icons/Ionicons";
import { observer } from "@legendapp/state/react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { notes$ } from "@/src/db/SupaLegend";
import { useTheme } from "@/src/hooks/theme/ThemeContext";
import { useRouter } from "expo-router";

const Note = ({ note }: { note: Tables<"notes"> }) => {
  console.log(note);
  const { push } = useRouter();
  const handlePress = () => {
    push(`/preview/${note.id}`);
  };
  const { colorScheme } = useTheme();
  return (
    <TouchableOpacity
      key={note.id}
      onPress={handlePress}
      className="p-4 border-b-neutral-50 border-b-[1px]"
    >
      <View className="flex-1 flex-row justify-between items-center">
        <Text className="text-neutral-50">{note.title}</Text>
        <Icon
          name="chevron-forward"
          size={24}
          color={colorScheme === "dark" ? "#fff" : "#000"}
        />
      </View>
    </TouchableOpacity>
  );
};

const Item = ({ item: note }: { item: Tables<"notes"> }) => (
  <Note note={note} />
);

export const NoteList = observer(() => {
  const notes = notes$.get() ?? {};
  console.log(notes);
  return (
    <FlatList
      data={Object.values(notes)}
      renderItem={Item}
      ListEmptyComponent={<Text>No notes</Text>}
    />
  );
});
