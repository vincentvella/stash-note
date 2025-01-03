import { useTheme } from "@/src/hooks/theme/ThemeContext";
import { useRef, useState } from "react";
import RichTextEditor from "./rich-text-editor";
import { ToolbarRef } from "./plugins/toolbar-plugin";
import { FloatingToolbar } from "./toolbar/floating-toolbar";
import { LayoutRectangle, Platform, View } from "react-native";
import { EditorState, useToolbarState } from "./useToolbarState";
import { NonFunctionProperties } from "./toolbar/types";
import { WebViewMessageEvent } from "react-native-webview";

type EditorProps = {
  setEditorState: (state: string) => void;
  value?: string;
  lastUpdatedDevice: string | null;
  currentDeviceId: string;
};

const onMessage = (event: WebViewMessageEvent) => {
  event.persist();
  let dataPayload;
  try {
    dataPayload = JSON.parse(event.nativeEvent.data);
  } catch (e) {}
  const [details, ...message] = dataPayload ?? [];

  if (details?.type) {
    if (details.type === "Console") {
      console.info(`[Webview Console]`, ...message);
    } else {
      console.log(dataPayload);
    }
  }
};

export function Editor({
  setEditorState,
  value,
  lastUpdatedDevice,
  currentDeviceId,
}: EditorProps) {
  const ref = useRef<ToolbarRef>(null);
  const { colorScheme } = useTheme();
  const [layout, setLayout] = useState<LayoutRectangle>();
  const syncAll = useToolbarState((state) => state.syncAll);
  function sync(state: NonFunctionProperties<EditorState>) {
    syncAll(state);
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
            dom={{ onMessage }}
            sync={sync}
            colorScheme={colorScheme}
            value={value}
            setEditorState={setEditorState}
            lastUpdatedDevice={lastUpdatedDevice}
            currentDeviceId={currentDeviceId}
            platform={Platform.OS}
            width={layout.width}
            height={layout.height}
          />
        )}
      </View>
      <FloatingToolbar editorRef={ref} />
    </>
  );
}
