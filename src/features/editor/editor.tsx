import { useTheme } from "@/src/hooks/theme/ThemeContext";
import { useRef, useState } from "react";
import RichTextEditor from "./rich-text-editor";
import { ToolbarRef } from "./plugins/toolbar-plugin";
import { FloatingToolbar } from "./floating-toolbar";

export function Editor() {
  const ref = useRef<ToolbarRef>(null);
  const [editorState, setEditorState] = useState<string | null>(null);
  const [plainText, setPlainText] = useState<string>("");
  const { colorScheme } = useTheme();
  return (
    <>
      <RichTextEditor
        ref={ref}
        colorScheme={colorScheme}
        setEditorState={setEditorState}
        setPlainText={setPlainText}
      />
      <FloatingToolbar editorRef={ref} />
    </>
  );
}
