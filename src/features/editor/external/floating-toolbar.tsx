import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
} from "react-native";
import { ToolbarRef } from "../plugins/toolbar-plugin";
import { Toolbar } from "./toolbar";
import { useKeyboardVerticalOffset } from "./useKeyboardVerticalOffset";
import { FormattingToolbar } from "./formatting-toolbar";
import { CommandPopup } from "./popups/command-popup";
import { LanguageSelector } from "./popups/language-popup";
import { LinkEditToolbar } from "./popups/link-edit-popup";
import { cn } from "@/src/utilities/cn";
import { Text } from "../../core/text";
import { BlurView } from "expo-blur";
import { LoadingPopup } from "./popups/loading-popup";

type FloatingToolbarProps = {
  editorRef: React.RefObject<ToolbarRef>;
};

const behavior = Platform.OS === "ios" ? "padding" : "height";

export const FloatingToolbar = ({ editorRef }: FloatingToolbarProps) => {
  const keyboardVerticalOffset = useKeyboardVerticalOffset();
  return (
    <>
      <KeyboardAvoidingView
        pointerEvents="box-none"
        behavior={behavior}
        className={cn("absolute w-full", "bottom-0")}
        keyboardVerticalOffset={keyboardVerticalOffset}
      >
        <Toolbar editorRef={editorRef} />
      </KeyboardAvoidingView>
      <KeyboardAvoidingView
        pointerEvents="box-none"
        behavior={behavior}
        className={cn("absolute w-full", "bottom-0")}
        keyboardVerticalOffset={keyboardVerticalOffset}
      >
        <FormattingToolbar editorRef={editorRef} />
      </KeyboardAvoidingView>
      <KeyboardAvoidingView
        pointerEvents="box-none"
        behavior={behavior}
        className={cn("absolute w-full", "bottom-0 top-0 justify-center")}
        keyboardVerticalOffset={keyboardVerticalOffset}
      >
        <CommandPopup editorRef={editorRef} />
      </KeyboardAvoidingView>
      <KeyboardAvoidingView
        pointerEvents="box-none"
        behavior={behavior}
        className={cn("absolute w-full", "bottom-0")}
        keyboardVerticalOffset={keyboardVerticalOffset}
      >
        <LanguageSelector editorRef={editorRef} />
      </KeyboardAvoidingView>
      <KeyboardAvoidingView
        pointerEvents="box-none"
        behavior={behavior}
        className={cn("absolute w-full", "bottom-0 top-0 justify-center")}
        keyboardVerticalOffset={keyboardVerticalOffset}
      >
        <LinkEditToolbar editorRef={editorRef} />
      </KeyboardAvoidingView>
      <LoadingPopup />
    </>
  );
};
