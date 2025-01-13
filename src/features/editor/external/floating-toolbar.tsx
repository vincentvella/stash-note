import { KeyboardAvoidingView, Platform } from "react-native";
import { ToolbarRef } from "../plugins/toolbar-plugin";
import { Toolbar } from "./toolbar";
import { useKeyboardVerticalOffset } from "./useKeyboardVerticalOffset";
import { FormattingToolbar } from "./formatting-toolbar";
import { CommandPopup } from "./popups/command-popup";
import { LanguageSelector } from "./popups/language-popup";
import { LinkEditToolbar } from "./popups/link-edit-popup";
import { cn } from "@/src/utilities/cn";
import { LoadingPopup } from "./popups/loading-popup";
import TenorPopup from "./popups/tenor-popup";
import { ExcalidrawPopup } from "./popups/excalidraw-popup";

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

      <KeyboardAvoidingView
        pointerEvents="box-none"
        behavior={behavior}
        className={cn(
          "absolute w-full",
          "bottom-0 top-0 left-0 right-0 justify-center",
        )}
        keyboardVerticalOffset={keyboardVerticalOffset}
      >
        <ExcalidrawPopup />
      </KeyboardAvoidingView>
      <TenorPopup editorRef={editorRef} />
      <LoadingPopup />
    </>
  );
};
