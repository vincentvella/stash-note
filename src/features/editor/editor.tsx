import { useTheme } from "@/src/hooks/theme/ThemeContext";
import { useRef, useState } from "react";
import LexicalEditor from "./lexical-editor";
import { ToolbarRef } from "./plugins/toolbar-plugin";
import { FloatingToolbar } from "./external/floating-toolbar";
import {
  KeyboardAvoidingView,
  LayoutRectangle,
  Platform,
  View,
} from "react-native";
import { EditorState, useToolbarState } from "./useToolbarState";
import { NonFunctionProperties } from "./external/types";
import { WebViewMessageEvent } from "react-native-webview";
import { supabase } from "@/src/db/SupaLegend";
import { cn } from "@/src/utilities/cn";
import { useKeyboardVerticalOffset } from "./external/useKeyboardVerticalOffset";
import { behavior } from "./constants";
import { useExternalEditorStore } from "./external/useExternalEditorStore";
import { AppState } from "@excalidraw/excalidraw/types/types";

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

const SUPABASE_URL = process.env.EXPO_SUPABASE_URL as string;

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
  const setExcalidrawData = useExternalEditorStore(
    (state) => state.setExcalidrawData,
  );
  const setExcalidrawNodeKey = useExternalEditorStore(
    (state) => state.setExcalidrawNodeKey,
  );

  function sync(state: NonFunctionProperties<EditorState>) {
    syncAll(state);
  }

  async function handleImageDelete(url: string) {
    if (url.startsWith(SUPABASE_URL)) {
      const file = url.replace(
        `${SUPABASE_URL}/storage/v1/object/public/note_images/`,
        "",
      );
      await supabase.storage.from("note_images").remove([file]);
    }
  }

  function handleEditExcalidrawData(nodeKey: string, data: string) {
    const { elements = [], files = {} } = JSON.parse(data);
    const appState = { theme: "dark" } as AppState;
    setExcalidrawNodeKey(nodeKey);
    setExcalidrawData({ elements, files, appState });
  }

  const keyboardVerticalOffset = useKeyboardVerticalOffset();

  return (
    <>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={behavior}
        keyboardVerticalOffset={keyboardVerticalOffset}
      >
        <View
          className="flex-1"
          onLayout={(e) => setLayout(e.nativeEvent.layout)}
        >
          {layout && (
            <View style={{ width: layout.width, height: layout.height }}>
              <LexicalEditor
                ref={ref}
                dom={{ onMessage }}
                sync={sync}
                colorScheme={colorScheme}
                value={value}
                setEditorState={setEditorState}
                handleImageDelete={handleImageDelete}
                handleEditExcalidrawData={handleEditExcalidrawData}
                lastUpdatedDevice={lastUpdatedDevice}
                currentDeviceId={currentDeviceId}
                platform={Platform.OS}
                width={layout.width}
                height={layout.height}
              />
              <View className={cn(Platform.OS === "web" ? "mb-14" : "mb-16")} />
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
      <FloatingToolbar editorRef={ref} />
    </>
  );
}
