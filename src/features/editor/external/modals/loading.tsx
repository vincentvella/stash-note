import { cn } from "@/src/utilities/cn";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
} from "react-native";
import { useKeyboardVerticalOffset } from "../useKeyboardVerticalOffset";
import { BlurView } from "expo-blur";
import { Text } from "@/src/features/core/text";
import { useExternalEditorStore } from "../useExternalEditorStore";

const behavior = Platform.OS === "ios" ? "padding" : "height";

export function LoadingPopup() {
  const isLoading = useExternalEditorStore((state) => state.isUploadingImage);
  const keyboardVerticalOffset = useKeyboardVerticalOffset();
  if (!isLoading) {
    return null;
  }
  return (
    <KeyboardAvoidingView
      behavior={behavior}
      className={cn(
        "absolute w-full",
        "bottom-0 top-0 justify-center items-center",
      )}
      keyboardVerticalOffset={keyboardVerticalOffset}
    >
      <BlurView
        style={StyleSheet.absoluteFillObject}
        tint="light"
        intensity={30}
        experimentalBlurMethod="dimezisBlurView"
      />
      <View className="bg-neutral-900 p-12 rounded-xl">
        <ActivityIndicator size="large" />
        <Text className="text-xl pt-6">Uploading Image</Text>
      </View>
    </KeyboardAvoidingView>
  );
}
