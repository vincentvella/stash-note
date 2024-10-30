import { useEffect, useRef } from "react";
import { ScrollView, Text, TextInput, View } from "react-native";
import { updateNoteField, useHandleCloseNote } from "@/src/db/SupaLegend";
import { useEditorStore } from "@/src/features/editor/state";
import Icon from "@expo/vector-icons/Ionicons";
import Button from "../core/button";

function lowercaseField(field: "Title" | "Text"): "title" | "text" {
  return field.toLowerCase() as "title" | "text";
}

function useEditField(id: string | undefined, field: "Title" | "Text") {
  const timeout = useRef<NodeJS.Timeout | undefined>();
  const loadingTimeout = useRef<NodeJS.Timeout | undefined>();
  const ref = useRef<string>("");
  const setSyncing = useEditorStore((state) => state[`setSyncing${field}`]);
  function setValue(value: string) {
    ref.current = value;
    if (timeout.current) {
      clearTimeout(timeout.current);
    }
    if (loadingTimeout.current) {
      clearTimeout(loadingTimeout.current);
    }
    if (id) {
      updateNoteField(id, lowercaseField(field), value);
    }
    timeout.current = setTimeout(() => {
      setSyncing(true);
      loadingTimeout.current = setTimeout(() => {
        setSyncing(false);
      }, 1000);
    }, 1000);
  }
  return setValue;
}

type EditorProps = {
  id: string | undefined;
  parentId?: string;
  title?: string;
  text?: string;
};

export default function Editor({ id, title, text, parentId }: EditorProps) {
  const setTitle = useEditField(id, "Title");
  const setText = useEditField(id, "Text");
  const titleRef = useRef<TextInput>(null);
  const textRef = useRef<TextInput>(null);

  useEffect(() => {
    if (titleRef.current) {
      titleRef.current?.setNativeProps({ text: title });
    }
    if (textRef.current) {
      textRef.current?.setNativeProps({ text: text });
    }
  }, []);

  useHandleCloseNote(id);

  return (
    <View className="flex-1 m-2">
      <TextInput
        ref={titleRef}
        className="text-neutral-50 text-2xl py-2"
        editable={!!id}
        onChangeText={setTitle}
        placeholder="Title"
      />
      <View className="flex-row bg-neutral-50 opacity-25 h-[1px]" />
      <ScrollView className="flex-0 flex-grow-0 flex-row" horizontal>
        <Button
          href={`note/${id}/edit/newChild`}
          className="my-2 p-2 border border-neutral-50 rounded-full flex-row items-center"
        >
          <Text className="text-neutral-50">Add Page</Text>
          <Icon name="add" size={20} color="#fafafa" />
        </Button>
      </ScrollView>
      <View className="flex-row bg-neutral-50 opacity-25 h-[1px]" />
      <TextInput
        ref={textRef}
        className="text-neutral-50 flex-1 text-xl"
        onChangeText={setText}
        multiline
        placeholder="Content"
        editable={!!id}
      />
    </View>
  );
}
