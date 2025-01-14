import { Pressable, StyleSheet, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import Animated, { SlideInDown, SlideOutDown } from "react-native-reanimated";
import { Text } from "../../../core/text";
import { useExternalEditorStore } from "../useExternalEditorStore";
import Button from "../../../core/button";
import { NonFunctionProperties, ToolbarProps } from "../types";
import type { HeadingTagType } from "@lexical/rich-text";
import { BlurView } from "expo-blur";
import { ToolbarIcon } from "../toolbar-item";
import { EditorState, useToolbarState } from "../../useToolbarState";
import { cn } from "@/src/utilities/cn";

interface CommandItemProps extends ToolbarProps {
  symbol: string;
  label: string;
  editorRefAttribute: HeadingTagType;
  evaluation?: (state: NonFunctionProperties<EditorState>) => boolean;
  name?: keyof EditorState;
}

function CommandItem({
  symbol,
  label,
  editorRef,
  editorRefAttribute,
  name,
  evaluation,
}: CommandItemProps) {
  const isActive = useToolbarState((state) =>
    name ? state[name] : evaluation?.(state),
  );
  const toggleMetaMenu = useExternalEditorStore(
    (state) => state.toggleMetaMenu,
  );
  function handlePress() {
    toggleMetaMenu();
    editorRef.current?.[editorRefAttribute]();
  }
  return (
    <Button
      className={cn("flex flex-row flex-1 h-16", isActive && "bg-neutral-500")}
      onPress={handlePress}
    >
      <View className="flex-1 justify-center items-center">
        <Text className="text-2xl">{symbol}</Text>
      </View>
      <View className="flex-[4] justify-center items-center">
        <Text className="text-2xl">{label}</Text>
      </View>
    </Button>
  );
}

export function CommandPopup({ editorRef }: ToolbarProps) {
  const isMetaMenuOpen = useExternalEditorStore(
    (state) => state.isMetaMenuOpen,
  );
  const toggleMetaMenu = useExternalEditorStore(
    (state) => state.toggleMetaMenu,
  );
  if (!isMetaMenuOpen) {
    return null;
  }
  return (
    <Pressable className="flex-1" onPress={toggleMetaMenu}>
      <BlurView
        style={StyleSheet.absoluteFillObject}
        tint="light"
        intensity={30}
        experimentalBlurMethod="dimezisBlurView"
      />
      <Animated.View entering={SlideInDown} exiting={SlideOutDown}>
        <View className="bg-neutral-900 p-1 h-full m-2 rounded-lg flex">
          <Text className="text-2xl p-4 text-center">Command Menu</Text>
          <View className="absolute top-3 right-3">
            <ToolbarIcon
              icon="close"
              handlePress={toggleMetaMenu}
              isActive
              className="p-1 rounded-full"
            />
          </View>
          <ScrollView>
            <CommandItem
              name="isH1"
              editorRef={editorRef}
              symbol="H1"
              label="Heading 1"
              editorRefAttribute="h1"
            />
            <CommandItem
              name="isH2"
              editorRef={editorRef}
              symbol="H2"
              label="Heading 2"
              editorRefAttribute="h2"
            />
            <CommandItem
              name="isH3"
              editorRef={editorRef}
              symbol="H3"
              label="Heading 3"
              editorRefAttribute="h3"
            />
            <CommandItem
              name="isH4"
              editorRef={editorRef}
              symbol="H4"
              label="Heading 4"
              editorRefAttribute="h4"
            />
            <CommandItem
              name="isH5"
              editorRef={editorRef}
              symbol="H5"
              label="Heading 5"
              editorRefAttribute="h5"
            />
            <CommandItem
              name="isH6"
              editorRef={editorRef}
              symbol="H6"
              label="Heading 6"
              editorRefAttribute="h6"
            />
          </ScrollView>
        </View>
      </Animated.View>
    </Pressable>
  );
}
