import { useEffect, useRef, useState } from "react";
import { TextInput, View } from "react-native";
import {
  createDraft,
  updateNoteField,
  useHandleCloseNote,
} from "@/src/db/SupaLegend";
import { useEditorStore } from "@/src/features/editor/state";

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

export default function New() {
  const [id, setId] = useState<string | undefined>();
  const setActiveId = useEditorStore((state) => state.setActiveId);
  const setTitle = useEditField(id, "Title");
  const setText = useEditField(id, "Text");
  const titleRef = useRef<TextInput>(null);
  // if (titleRef.current) {
  //   titleRef.current?.setNativeProps({ text: "hell" });
  // }

  useHandleCloseNote(id);

  useEffect(() => {
    const draftId = createDraft();
    setId(draftId);
    setActiveId(draftId);
    return () => {
      setActiveId(undefined);
    };
  }, []);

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
      <TextInput
        className="text-neutral-50 flex-1 text-xl"
        onChangeText={setText}
        multiline
        placeholder="Content"
        editable={!!id}
      />
    </View>
  );
}
