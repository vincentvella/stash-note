import { useTheme } from "@/src/hooks/theme/ThemeContext";
import { useRef, useState } from "react";
import LexicalEditor from "./lexical-editor";
import { ToolbarRef } from "./plugins/toolbar-plugin";
import { FloatingToolbar } from "./external/floating-toolbar";
import {
  ActivityIndicator,
  LayoutRectangle,
  Platform,
  View,
} from "react-native";
import { EditorState, useToolbarState } from "./useToolbarState";
import { NonFunctionProperties } from "./external/types";
import { WebViewMessageEvent } from "react-native-webview";
import { Text } from "../core/text";
import { supabase } from "@/src/db/SupaLegend";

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

  async function handleImageDelete(url: string) {
    const file = url.replace(
      `${process.env.EXPO_PUBLIC_SUPABASE_URL}/storage/v1/object/public/note_images/`,
      "",
    );
    await supabase.storage.from("note_images").remove([file]);
  }

  return (
    <>
      <View
        className="flex-1"
        onLayout={(e) => setLayout(e.nativeEvent.layout)}
      >
        {layout && (
          <LexicalEditor
            ref={ref}
            dom={{ onMessage }}
            sync={sync}
            colorScheme={colorScheme}
            value={value}
            setEditorState={setEditorState}
            handleImageDelete={handleImageDelete}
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
