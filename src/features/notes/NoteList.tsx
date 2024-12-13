import { Tables } from "@/src/db/database.types";
import Icon from "@expo/vector-icons/Ionicons";
import { observer } from "@legendapp/state/react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { notes$ } from "@/src/db/SupaLegend";
import { useTheme } from "@/src/hooks/theme/ThemeContext";
import { useRouter } from "expo-router";
import { EmptyNotes } from "./EmptyNotes";

const Note = ({ note }: { note: Tables<"notes"> }) => {
  const { push } = useRouter();
  const handlePress = () => {
    push(`/note/${note.id}`);
  };
  const { colorScheme } = useTheme();
  return (
    <TouchableOpacity
      key={note.id}
      onPress={handlePress}
      className="p-4 border-b-neutral-50 border-b-[1px] h-16"
    >
      <View className="flex-1 flex-row justify-between items-center">
        <Text
          numberOfLines={1}
          className="text-neutral-50 text-2xl font-system"
        >
          {note.title}
        </Text>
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
  const data = Object.values(notes).filter(
    (note) => note.id && note.title && !note.parent_id,
  );
  return (
    <FlatList
      keyExtractor={(item) => item.id}
      data={data}
      renderItem={Item}
      ListEmptyComponent={EmptyNotes}
    />
  );
});
