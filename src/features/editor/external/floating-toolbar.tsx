import { KeyboardAvoidingView, Platform } from "react-native";
import { ToolbarRef } from "../plugins/toolbar-plugin";
import { Toolbar } from "./toolbar";
import { useKeyboardVerticalOffset } from "./useKeyboardVerticalOffset";
import { FormattingToolbar } from "./formatting-toolbar";
import { CommandModal } from "./modals/command";
import { LanguageSelector } from "./modals/language";
import { LinkEditToolbar } from "./modals/link-edit";
import { cn } from "@/src/utilities/cn";
import { LoadingModal } from "./modals/loading";
import TenorModal from "./modals/tenor";
import { ExcalidrawModal } from "./modals/excalidraw";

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
        <CommandModal editorRef={editorRef} />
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
        <ExcalidrawModal editorRef={editorRef} />
      </KeyboardAvoidingView>
      <TenorModal editorRef={editorRef} />
      <LoadingModal />
    </>
  );
};
