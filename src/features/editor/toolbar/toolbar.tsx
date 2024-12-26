import { ScrollView } from "react-native";
import { ToolbarIcon } from "./toolbar-item";
import { ToolbarProps } from "./types";
import { useExternalEditorStore } from "../useExternalEditorStore";

export const Toolbar = ({ editorRef }: ToolbarProps) => {
  const setIsFormatting = useExternalEditorStore(
    (state) => state.handleFormatting,
  );
  const toggleMetaMenu = useExternalEditorStore(
    (state) => state.toggleMetaMenu,
  );
  return (
    <ScrollView className="bg-neutral-900 p-1" horizontal>
      <ToolbarIcon icon="undo" handlePress={() => editorRef?.current?.undo()} />
      <ToolbarIcon icon="redo" handlePress={() => editorRef?.current?.redo()} />
      <ToolbarIcon icon="rtt" handlePress={setIsFormatting} />
      <ToolbarIcon icon="keyboard-command" handlePress={toggleMetaMenu} />
    </ScrollView>
  );
};
