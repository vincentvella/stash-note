import {
  notes$,
  updateNoteField,
  useHandleCloseNote,
} from "@/src/db/SupaLegend";
import { Pressable, ScrollView, View } from "react-native";
import { observer } from "@legendapp/state/react";
import Button from "../core/button";
import Icon from "@expo/vector-icons/Ionicons";
import { useEditorStore } from "../editor/state";
import { useEffect, useRef } from "react";
import { Text } from "@/src/features/core/text";
import { useIconColor } from "@/src/hooks/theme/useIconColor";
import { TextInput, TextInputType } from "../core/text-input";
import { Editor } from "../editor/editor";
import { Link } from "expo-router";

type NoteProps = {
  id: string;
  preview?: boolean;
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

function isTextEmpty(text: string | null | undefined) {
  return text === null || text === undefined || text === "";
}

const Note: React.FC<NoteProps> = observer(({ id, preview = false }) => {
  const hasTappedWithoutScroll = useRef(false);
  const editingTitle = useEditorStore((state) => state.editingTitle);
  const editingText = useEditorStore((state) => state.editingText);
  const setEditingTitle = useEditorStore((state) => state.setEditingTitle);
  const setEditingText = useEditorStore((state) => state.setEditingText);
  const onLeaveEditor = useEditorStore((state) => state.onLeaveEditor);
  const notes = notes$?.get() ?? {};
  const note = notes[id as string];
  const children = Object.values(notes).filter((note) => note.parent_id === id);

  const setTitle = useEditField(id, "Title");
  const setText = useEditField(id, "Text");
  const titleRef = useRef<TextInputType>(null);
  const textRef = useRef<TextInputType>(null);

  useEffect(() => {
    if (editingTitle === true) {
      if (titleRef.current) {
        titleRef.current?.setNativeProps({ text: note?.title });
        titleRef.current?.focus();
      }
    }
  }, [editingTitle]);

  useEffect(() => {
    if (editingText === true) {
      if (textRef.current) {
        textRef.current?.setNativeProps({ text: note?.text });
        textRef.current?.focus();
      }
    }
  }, [editingText]);

  useEffect(() => {
    return () => {
      onLeaveEditor();
    };
  }, []);

  useHandleCloseNote(id);

  function handleScroll() {
    if (hasTappedWithoutScroll.current) {
      hasTappedWithoutScroll.current = false;
      return;
    }
  }

  function handleTouchStart() {
    hasTappedWithoutScroll.current = true;
  }

  function handleTouchEnd() {
    if (hasTappedWithoutScroll.current) {
      hasTappedWithoutScroll.current = false;
      setEditingText();
      return;
    }
  }

  const iconColor = useIconColor();

  if (!note) return null;
  return (
    <View className="flex-1">
      <Pressable onPress={setEditingTitle}>
        {editingTitle || isTextEmpty(note.title) ? (
          <TextInput
            ref={titleRef}
            onFocus={setEditingTitle}
            editable={!!id}
            onChangeText={setTitle}
            placeholder="Title"
          />
        ) : (
          <Text className="text-2xl py-2">{note.title}</Text>
        )}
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
      <Editor setEditorState={setText} initialValue={note?.text ?? undefined} />
    </View>
  );
});

Note.displayName = "Note";

export default Note;
