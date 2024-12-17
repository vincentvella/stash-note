import { useTheme } from "@/src/hooks/theme/ThemeContext";
import { useRef, useState } from "react";
import RichTextEditor from "./rich-text-editor";
import { ToolbarRef } from "./plugins/toolbar-plugin";
import { FloatingToolbar } from "./toolbar/floating-toolbar";
import { LayoutRectangle, View } from "react-native";

type EditorProps = {
  setEditorState: (state: string) => void;
  initialValue?: string;
};

export function Editor({ setEditorState, initialValue }: EditorProps) {
  const ref = useRef<ToolbarRef>(null);
  const { colorScheme } = useTheme();
  const [layout, setLayout] = useState<LayoutRectangle>();
  return (
    <>
      <View
        className="flex-1"
        onLayout={(e) => setLayout(e.nativeEvent.layout)}
      >
        {layout && (
          <RichTextEditor
            ref={ref}
            colorScheme={colorScheme}
            initialValue={initialValue}
            setEditorState={setEditorState}
            width={layout.width}
            height={layout.height}
          />
        )}
      </View>
      <FloatingToolbar editorRef={ref} />
    </>
  );
}
