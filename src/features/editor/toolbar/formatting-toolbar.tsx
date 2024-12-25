import { useExternalEditorStore } from "../useExternalEditorStore";
import { ToolbarProps } from "./types";
import Animated, { SlideInDown, SlideOutDown } from "react-native-reanimated";
import { ScrollView, View } from "react-native";
import { ToolbarIcon, ToolbarItem } from "./toolbar-item";
import { AlignmentDropdown } from "./alignment-dropdown";
import Button from "../../core/button";
import { Text } from "../../core/text";
import { useToolbarState } from "../useToolbarState";

interface FormattingToolbar extends ToolbarProps {}

export function FormattingToolbar({ editorRef }: FormattingToolbar) {
  const isFormatting = useExternalEditorStore((state) => state.isFormatting);
  const cancelFormatting = useExternalEditorStore(
    (state) => state.handleNotFormatting,
  );
  if (!isFormatting) {
    return null;
  }
  return (
    <Animated.View entering={SlideInDown} exiting={SlideOutDown}>
      <View className="flex-row bg-neutral-900 p-1">
        <ToolbarIcon icon="close" handlePress={cancelFormatting} />
        <ScrollView horizontal>
          <ToolbarItem
            name="isBold"
            icon="format-bold"
            onPress={() => editorRef?.current?.bold()}
          />
          <ToolbarItem
            name="isItalic"
            icon="format-italic"
            onPress={() => editorRef?.current?.italic()}
          />
          <ToolbarItem
            name="isUnderline"
            icon="format-underlined"
            onPress={() => editorRef?.current?.underline()}
          />
          <ToolbarItem
            name="isStrikethrough"
            icon="format-strikethrough"
            onPress={() => editorRef?.current?.strikethrough()}
          />
          <ToolbarItem
            name="isCode"
            icon="code"
            onPress={() => editorRef?.current?.code()}
          />
          <CodeLanguageTrigger />
          <AlignmentDropdown editorRef={editorRef} />
          <ToolbarItem
            evaluation={(state) => state.blockType === "bullet"}
            icon="format-list-bulleted"
            onPress={() => editorRef?.current?.bulletedList()}
          />
          <ToolbarItem
            evaluation={() => false}
            icon="format-indent-increase"
            onPress={() => editorRef?.current?.indent()}
          />
          <ToolbarItem
            evaluation={() => false}
            icon="format-indent-decrease"
            onPress={() => editorRef?.current?.outdent()}
          />
        </ScrollView>
      </View>
    </Animated.View>
  );
}

function CodeLanguageTrigger() {
  const nodeIsCode = useToolbarState((state) => state.isCode);

  const handleSelectingLanguage = useExternalEditorStore(
    (state) => state.handleSelectingLanguage,
  );

  if (!nodeIsCode) {
    return null;
  }

  return (
    <Button onPress={handleSelectingLanguage} className="p-1">
      <Text className="text-xl">Language</Text>
    </Button>
  );
}
