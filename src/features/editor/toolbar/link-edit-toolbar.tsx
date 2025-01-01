import { Pressable, StyleSheet, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import Icon from "@expo/vector-icons/Ionicons";
import * as WebBrowser from "expo-web-browser";
import { BlurView } from "@react-native-community/blur";
import { z } from "zod";
import { TextInput } from "../../core/text-input";
import { useState } from "react";
import { Text } from "../../core/text";
import Button from "../../core/button";
import { useToolbarState } from "../useToolbarState";
import { ToolbarProps } from "./types";
import { useIconColor } from "@/src/hooks/theme/useIconColor";
import { cn } from "@/src/utilities/cn";

const titleSchema = z.string().min(1).optional();
const urlSchema = z.string().min(1);

function checkAndSetError(
  value: z.SafeParseReturnType<string | undefined, string | undefined>,
  setError: (error: string | undefined) => void,
) {
  if (value.success) {
    return value.data;
  } else {
    setError(value.error.errors[0].message);
    return undefined;
  }
}

function EditLink({ handleDismiss, setIsEditing, editorRef }: ViewLinkProps) {
  const iconColor = useIconColor();
  const focusedUrl = useToolbarState((state) => state.focusedLink);
  const [title, setTitle] = useState(focusedUrl?.textContent ?? "");
  const [titleError, setTitleError] = useState<string | undefined>();
  const [url, setUrl] = useState(focusedUrl?.url ?? "");
  const [urlError, setUrlError] = useState<string | undefined>();

  function handleSubmit() {
    const titleValue = checkAndSetError(
      titleSchema.safeParse(title),
      setTitleError,
    );
    const urlValue = checkAndSetError(urlSchema.safeParse(url), setUrlError);
    if (titleValue && urlValue) {
      editorRef?.current?.setLink(title, url);
      editorRef?.current?.clearFocusedLink();
      setIsEditing(false);
    }
  }

  return (
    <View onStartShouldSetResponder={() => true}>
      <View className="flex-row justify-end">
        <Button onPress={handleDismiss}>
          <Icon name="close" size={20} color={iconColor} />
        </Button>
      </View>
      <Text className="text-sm pl-1">Title</Text>
      <TextInput
        autoCapitalize="none"
        autoComplete="off"
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
      />
      <Text
        className={cn(
          "text-red-500 dark:text-red-500 text-sm pl-1 pb-2",
          !titleError && "invisible",
        )}
      >
        {titleError ? titleError.replace("String", "Title") : " "}
      </Text>
      <Text className="text-sm pl-1">URL</Text>
      <TextInput
        autoCapitalize="none"
        autoComplete="off"
        placeholder="Enter link"
        value={url}
        onChangeText={setUrl}
      />

      <Text
        className={cn(
          "text-red-500 dark:text-red-500 text-sm pl-1 pb-2",
          !urlError && "invisible",
        )}
      >
        {urlError ? urlError.replace("String", "URL") : " "}
      </Text>
      <View className="flex-row gap-2">
        <Button
          title="Cancel"
          className="flex-1 bg-neutral-600 p-2 my-2 rounded-lg"
          textProps={{ className: "text-xl" }}
          onPress={handleDismiss}
        />
        <Button
          title="Save"
          className="flex-1 bg-primary p-2 my-2 rounded-lg"
          textProps={{ className: "text-xl" }}
          onPress={handleSubmit}
        />
      </View>
    </View>
  );
}

interface ViewLinkProps extends ToolbarProps {
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
  handleDismiss: () => void;
}

function ViewLink({ setIsEditing, handleDismiss }: ViewLinkProps) {
  const focusedUrl = useToolbarState((state) => state.focusedLink);
  async function handlePress() {
    if (!focusedUrl) {
      return;
    }
    await WebBrowser.openBrowserAsync(focusedUrl.url);
  }
  const iconColor = useIconColor();
  if (!focusedUrl) {
    return null;
  }
  return (
    <View onStartShouldSetResponder={() => true}>
      <View className="flex-row justify-between">
        <Text className="text-xl">Link:</Text>
        <Button onPress={handleDismiss}>
          <Icon name="close" size={20} color={iconColor} />
        </Button>
      </View>
      <Text className="text-lg">{focusedUrl.textContent}</Text>
      <Text className="text-lg color-neutral-400 dark:color-neutral-400">
        {focusedUrl.url}
      </Text>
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
  const focusedUrl = useToolbarState((state) => state.focusedLink);
  const [isEditing, setIsEditing] = useState(false);
  function handleDismiss() {
    editorRef?.current?.clearFocusedLink();
    setIsEditing(false);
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
            <EditLink
              editorRef={editorRef}
              handleDismiss={handleDismiss}
              setIsEditing={setIsEditing}
            />
          ) : (
            <ViewLink
              editorRef={editorRef}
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
