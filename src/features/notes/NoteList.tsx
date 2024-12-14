import { Tables } from "@/src/db/database.types";
import Icon from "@expo/vector-icons/Ionicons";
import { observer } from "@legendapp/state/react";
import { FlatList, TouchableOpacity, View } from "react-native";
import { notes$ } from "@/src/db/SupaLegend";
import { useRouter } from "expo-router";
import { EmptyNotes } from "./EmptyNotes";
import { Text } from "@/src/features/core/text";
import { useIconColor } from "@/src/hooks/theme/useIconColor";

const Note = ({ note }: { note: Tables<"notes"> }) => {
  const { push } = useRouter();
  const handlePress = () => {
    push(`/note/${note.id}`);
  };
  const iconColor = useIconColor();
  return (
    <TouchableOpacity
      key={note.id}
      onPress={handlePress}
      className="p-4 border-b-neutral-600 dark:border-b-neutral-50 border-b-[1px] h-16"
    >
      <View className="flex-1 flex-row justify-between items-center">
        <Text numberOfLines={1} className="text-2xl">
          {note.title}
        </Text>
        <Icon name="chevron-forward" size={24} color={iconColor} />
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
