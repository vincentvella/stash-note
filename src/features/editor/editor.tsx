import { useTheme } from "@/src/hooks/theme/ThemeContext";
import { useRef, useState } from "react";
import RichTextEditor from "./rich-text-editor";
import { ToolbarRef } from "./plugins/toolbar-plugin";
import { FloatingToolbar } from "./toolbar/floating-toolbar";
import { LayoutRectangle, View } from "react-native";
import { EditorState, useToolbarState } from "./useToolbarState";
import { NonFunctionProperties } from "./toolbar/types";
import * as WebBrowser from "expo-web-browser";

type EditorProps = {
  setEditorState: (state: string) => void;
  initialValue?: string;
};

export function Editor({ setEditorState, initialValue }: EditorProps) {
  const initialValueRef = useRef<string | undefined>(initialValue);
  const ref = useRef<ToolbarRef>(null);
  const { colorScheme } = useTheme();
  const [layout, setLayout] = useState<LayoutRectangle>();
  const syncAll = useToolbarState((state) => state.syncAll);
  function sync(state: NonFunctionProperties<EditorState>) {
    syncAll(state);
  }
  async function onClickLink(url: string) {
    await WebBrowser.openBrowserAsync(url);
  }
  return (
    <>
      <View
        className="flex-1"
        onLayout={(e) => setLayout(e.nativeEvent.layout)}
      >
        {layout && (
          <RichTextEditor
            ref={ref}
            sync={sync}
            onClickLink={onClickLink}
            colorScheme={colorScheme}
            initialValue={initialValueRef.current}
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
