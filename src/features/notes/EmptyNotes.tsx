import { Text, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Button from "../core/button";

export function EmptyNotes() {
  const { height } = useWindowDimensions();
  const { bottom, top } = useSafeAreaInsets();
  return (
    <View
      className="flex-1 flex-row justify-center items-center"
      style={{ height: height - bottom - top }}
    >
      <View>
        <Text className="text-neutral-50 mb-4 font-system">
          No notes, add a note
        </Text>
        <Button className="bg-primary p-4 rounded-xl" href="/new">
          <Text className="text-neutral-50 font-system">Add Note</Text>
        </Button>
      </View>
    </View>
  );
}
