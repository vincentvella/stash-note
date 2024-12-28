import { Pressable, StyleSheet, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import Icon from "@expo/vector-icons/Ionicons";
import * as WebBrowser from "expo-web-browser";
import { BlurView } from "@react-native-community/blur";
import { TextInput } from "../../core/text-input";
import { useState } from "react";
import { Text } from "../../core/text";
import Button from "../../core/button";
import { useToolbarState } from "../useToolbarState";
import { ToolbarProps } from "./types";
import { useIconColor } from "@/src/hooks/theme/useIconColor";
import { cn } from "@/src/utilities/cn";

function EditLink() {
  return (
    <>
      <TextInput placeholder="Title" />
      <TextInput placeholder="Enter link" />
    </>
  );
}

type ViewLinkProps = {
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
  handleDismiss: () => void;
};

function ViewLink({ setIsEditing, handleDismiss }: ViewLinkProps) {
  const focusedUrl = useToolbarState((state) => state.focusedLink);
  async function handlePress() {
    if (!focusedUrl) {
      return;
    }
    await WebBrowser.openBrowserAsync(focusedUrl);
  }
  const iconColor = useIconColor();
  return (
    <View onStartShouldSetResponder={() => true}>
      <View className="flex-row justify-between">
        <Text className="text-xl">Link:</Text>
        <Button onPress={handleDismiss}>
          <Icon name="close" size={20} color={iconColor} />
        </Button>
      </View>
      <Button
        textProps={{ className: cn("text-lg") }}
        onPress={handlePress}
        title={focusedUrl}
        className="p-1"
      />
      <View className="flex-row justify-end">
        <Button
          onPress={() => setIsEditing(true)}
          title="Edit"
          className="p-4"
        />
        <Button onPress={handlePress} title="Go" className="p-4" />
      </View>
    </View>
  );
}

interface LinkEditToolbarProps extends ToolbarProps {}

export function LinkEditToolbar({ editorRef }: LinkEditToolbarProps) {
  const set = useToolbarState((state) => state.set);
  const focusedUrl = useToolbarState((state) => state.focusedLink);
  const [isEditing, setIsEditing] = useState(false);
  function handleDismiss() {
    editorRef?.current?.clearFocusedLink();
    set("focusedLink", undefined);
  }
  if (!focusedUrl) {
    return null;
  }
  return (
    <Pressable className="flex-1" onPress={handleDismiss}>
      <Animated.View
        style={styles.animatedContainer}
        entering={FadeIn}
        exiting={FadeOut}
      >
        <BlurView
          style={styles.absolute}
          blurType="light"
          blurAmount={10}
          reducedTransparencyFallbackColor="white"
        />
        <View className="bg-neutral-900 p-4 m-4">
          {isEditing ? (
            <EditLink />
          ) : (
            <ViewLink
              handleDismiss={handleDismiss}
              setIsEditing={setIsEditing}
            />
          )}
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  animatedContainer: {
    flex: 1,
    justifyContent: "center",
  },
  absolute: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
});
