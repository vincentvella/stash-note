import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Button from "../core/button";
import { ToolbarRef } from "./plugins/toolbar-plugin";
import Icon from "@expo/vector-icons/MaterialIcons";
import { useIconColor } from "@/src/hooks/theme/useIconColor";
import { ComponentProps, useState } from "react";
import { cn } from "@/src/utilities/cn";

type FloatingToolbarProps = {
  editorRef: React.RefObject<ToolbarRef>;
};

export const FloatingToolbar = ({ editorRef }: FloatingToolbarProps) => {
  const { top } = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const headerHeight = isLandscape ? 32 : 36;
  const keyboardVerticalOffset = headerHeight + top;
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={exampleStyles.keyboardAvoidingView}
      keyboardVerticalOffset={keyboardVerticalOffset}
    >
      <Toolbar editorRef={editorRef} />
    </KeyboardAvoidingView>
  );
};

type ToolbarProps = {
  editorRef: React.RefObject<ToolbarRef>;
};

const ToolbarItem = ({
  icon,
  onPress,
}: {
  icon: ComponentProps<typeof Icon>["name"];
  onPress: () => void;
}) => {
  const [isEnabled, setIsEnabled] = useState(false);
  console.log({ isEnabled });
  function handlePress() {
    setIsEnabled((t) => !t);
    onPress();
  }
  const iconColor = useIconColor();
  return (
    <View className={cn("p-2 m-1 rounded-lg", isEnabled && "bg-neutral-500")}>
      <Button
        icon={<Icon name={icon} size={24} color={iconColor} />}
        onPress={handlePress}
      />
    </View>
  );
};

const Toolbar = ({ editorRef }: ToolbarProps) => {
  return (
    <ScrollView className="bg-neutral-900" horizontal>
      <ToolbarItem
        icon="format-bold"
        onPress={() => editorRef?.current?.bold()}
      />
      <ToolbarItem
        icon="format-italic"
        onPress={() => editorRef?.current?.italic()}
      />
      <ToolbarItem
        icon="format-underlined"
        onPress={() => editorRef?.current?.underline()}
      />
      <ToolbarItem
        icon="format-strikethrough"
        onPress={() => editorRef?.current?.strikethrough()}
      />
    </ScrollView>
  );
};

const exampleStyles = StyleSheet.create({
  keyboardAvoidingView: {
    position: "absolute",
    width: "100%",
    bottom: 0,
  },
});
