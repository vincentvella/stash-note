import { useExternalEditorStore } from "./useExternalEditorStore";
import { ToolbarProps } from "./types";
import Animated, {
  Easing,
  ReduceMotion,
  SlideInDown,
  SlideOutDown,
  runOnUI,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { ScrollView, View } from "react-native";
import { ToolbarIcon, ToolbarItem } from "./toolbar-item";
import { AlignmentDropdown } from "./popups/alignment-poppup";
import Button from "../../core/button";
import { Text } from "../../core/text";
import { useToolbarState } from "../useToolbarState";
import { useEffect } from "react";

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
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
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
          <ToolbarItem
            name="isLink"
            icon="link"
            onPress={() => editorRef?.current?.link()}
          />
          <AlignmentDropdown editorRef={editorRef} />
          <ToolbarItem
            evaluation={(state) => state.blockType === "quote"}
            icon="format-quote"
            onPress={() => editorRef?.current?.quote()}
          />
          <ToolbarItem
            evaluation={(state) => state.blockType === "bullet"}
            icon="format-list-bulleted"
            onPress={() => editorRef?.current?.bulletedList()}
          />
          <ToolbarItem
            evaluation={(state) => state.blockType === "number"}
            icon="format-list-numbered"
            onPress={() => editorRef?.current?.numberedList()}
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
  const width = useSharedValue(0);
  const nodeIsCode = useToolbarState((state) => state.isCode);

  function languageSelectorWorklet(nodeIsCode: boolean) {
    "worklet";
    if (nodeIsCode) {
      width.value = withTiming(100, {
        duration: 500,
        easing: Easing.ease,
        reduceMotion: ReduceMotion.System,
      });
    } else {
      width.value = withTiming(0, {
        duration: 500,
        easing: Easing.ease,
        reduceMotion: ReduceMotion.System,
      });
    }
  }

  const handleSelectingLanguage = useExternalEditorStore(
    (state) => state.handleSelectingLanguage,
  );

  useEffect(() => {
    runOnUI(languageSelectorWorklet)(nodeIsCode);
  }, [nodeIsCode]);

  const style = useAnimatedStyle(() => {
    return {
      width: width.value,
    };
  }, [width]);

  return (
    <Animated.View style={style} className="justify-center align-middle">
      <Button onPress={handleSelectingLanguage} className="p-1">
        <Text className="text-xl" numberOfLines={1} ellipsizeMode="clip">
          Language
        </Text>
      </Button>
    </Animated.View>
  );
}
