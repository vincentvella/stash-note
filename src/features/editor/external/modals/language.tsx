import { CODE_LANGUAGE_FRIENDLY_NAME_MAP } from "@lexical/code";
import { Text } from "../../../core/text";
import Animated, { SlideInDown, SlideOutDown } from "react-native-reanimated";
import { ToolbarIcon } from "../toolbar-item";
import { ScrollView } from "react-native-gesture-handler";
import Button from "../../../core/button";
import { useExternalEditorStore } from "../useExternalEditorStore";
import { View } from "react-native";
import { ToolbarProps } from "../types";

export function LanguageSelector({ editorRef }: ToolbarProps) {
  const isSelectingLanguage = useExternalEditorStore(
    (state) => state.isSelectingLanguage,
  );
  const handleSelectedLanguage = useExternalEditorStore(
    (state) => state.handleSelectedLanguage,
  );

  function handleSelect(language: string) {
    editorRef.current?.setCodeLanguage(language);
    handleSelectedLanguage();
  }

  function handlePress() {
    handleSelectedLanguage();
  }

  if (!isSelectingLanguage) {
    return null;
  }

  return (
    <Animated.View entering={SlideInDown} exiting={SlideOutDown}>
      <View className="bg-neutral-900 p-1 h-full m-2 rounded-lg flex">
        <Text className="text-2xl p-4 text-center">Select Language</Text>
        <View className="absolute top-3 right-3">
          <ToolbarIcon
            icon="close"
            handlePress={handlePress}
            isActive
            className="p-1 rounded-full"
          />
        </View>
        <ScrollView className="h-80 mb-8">
          {Object.keys(CODE_LANGUAGE_FRIENDLY_NAME_MAP).map((key) => (
            <Button key={key} onPress={() => handleSelect(key)}>
              <Text className="text-2xl p-2">
                {CODE_LANGUAGE_FRIENDLY_NAME_MAP[key]}
              </Text>
            </Button>
          ))}
        </ScrollView>
      </View>
    </Animated.View>
  );
}
