import {
  notes$,
  updateNoteField,
  useHandleCloseNote,
} from "@/src/db/SupaLegend";
import { Pressable, ScrollView, View } from "react-native";
import { observer } from "@legendapp/state/react";
import Button from "../core/button";
import Icon from "@expo/vector-icons/Ionicons";
import { useEditorStore } from "../editor/useEditorStore";
import { useEffect, useRef } from "react";
import { Text } from "@/src/features/core/text";
import { useIconColor } from "@/src/hooks/theme/useIconColor";
import { TextInput, TextInputType } from "../core/text-input";
import { Editor } from "../editor/editor";
import { useToolbarState } from "../editor/useToolbarState";
import { useExternalEditorStore } from "../editor/external/useExternalEditorStore";
import { getDeviceId } from "@/lib/registration/device-id";

type NoteProps = {
  id: string;
};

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

const Note: React.FC<NoteProps> = observer(({ id }) => {
  const editingTitle = useEditorStore((state) => state.editingTitle);
  const setEditingTitle = useEditorStore((state) => state.setEditingTitle);
  const onTitleBlur = useEditorStore((state) => state.onTitleBlur);
  const onLeaveEditor = useEditorStore((state) => state.onLeaveEditor);
  const reset = useToolbarState((state) => state.reset);
  const resetExternalEditorState = useExternalEditorStore(
    (state) => state.resetExternalEditorState,
  );
  const notes = notes$?.get() ?? {};
  const note = notes[id as string];
  const children = Object.values(notes).filter((note) => note.parent_id === id);

  const setTitle = useEditField(id, "Title");
  const setText = useEditField(id, "Text");
  const titleRef = useRef<TextInputType>(null);

  useEffect(() => {
    if (!editingTitle) {
      titleRef.current?.blur();
    }
  }, [editingTitle]);

  useEffect(() => {
    return () => {
      onLeaveEditor();
      reset();
      resetExternalEditorState();
    };
  }, []);

  useHandleCloseNote(id);

  const iconColor = useIconColor();

  if (!note) return null;
  return (
    <View className="flex-1">
      <Pressable onPress={setEditingTitle}>
        <TextInput
          className="py-2"
          ref={titleRef}
          onFocus={setEditingTitle}
          onBlur={onTitleBlur}
          editable={!!id}
          value={note.title ?? ""}
          onChangeText={setTitle}
          placeholder="Title"
        />
      </Pressable>
      <View className="flex-row bg-neutral-600 dark:bg-neutral-50 opacity-25 h-[1px]" />
      <ScrollView className="flex-0 flex-grow-0 flex-row" horizontal>
        <Button
          href={`note/${id}/edit/newChild`}
          className="my-2 p-2 border border-neutral-600 dark:border-neutral-50 rounded-full flex-row items-center mr-2"
        >
          <Text>Add Page</Text>
          <Icon name="add" size={20} color={iconColor} />
        </Button>
        {children.map((child) => (
          <Button
            key={child.id}
            href={`note/${id}/${child.id}`}
            className="my-2 p-2 border border-neutral-600 dark:border-neutral-50 rounded-full flex-row items-center mr-2"
          >
            <Text>{child.title}</Text>
          </Button>
        ))}
      </ScrollView>
      <View className="flex-row bg-neutral-600 dark:bg-neutral-50 opacity-25 h-[1px]" />
      <Editor
        setEditorState={setText}
        lastUpdatedDevice={note.last_updated_device}
        currentDeviceId={getDeviceId()}
        value={note?.text ?? undefined}
      />
    </View>
  );
});

Note.displayName = "Note";

export default Note;
