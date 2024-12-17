import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ToolbarRef } from "../plugins/toolbar-plugin";
import { Toolbar } from "./toolbar";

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

const exampleStyles = StyleSheet.create({
  keyboardAvoidingView: {
    position: "absolute",
    width: "100%",
    bottom: 0,
  },
});
