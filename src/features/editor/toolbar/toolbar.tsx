import { ScrollView } from "react-native";
import { ToolbarIcon } from "./toolbar-item";
import { ToolbarProps } from "./types";
import { useExternalEditorStore } from "../useExternalEditorStore";

export const Toolbar = ({ editorRef: _editorRef }: ToolbarProps) => {
  const setIsFormatting = useExternalEditorStore(
    (state) => state.handleFormatting,
  );
  return (
    <ScrollView className="bg-neutral-900 p-1" horizontal>
      <ToolbarIcon icon="rtt" handlePress={setIsFormatting} />
    </ScrollView>
  );
};
