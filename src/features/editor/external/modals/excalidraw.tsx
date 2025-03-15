import ExcalidrawModalContent from "../../excalidraw/ui/excalidraw";
import { useState } from "react";
import { useExternalEditorStore } from "../useExternalEditorStore";
import { AppState, BinaryFiles } from "@excalidraw/excalidraw/types/types";
import { LayoutChangeEvent, LayoutRectangle, View } from "react-native";
import Button from "@/src/features/core/button";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useToolbarState } from "../../useToolbarState";
import { ToolbarProps } from "../types";
import { ExcalidrawInitialElements } from "../../excalidraw/types";

function ExcalidrawComponent({ editorRef }: ToolbarProps) {
  const {
    elements = [],
    files = {},
    appState = { theme: "dark" } as AppState,
  } = useExternalEditorStore((state) => state.excalidrawData);

  const nodeKey = useExternalEditorStore((state) => state.excalidrawNodeKey);
  const [layout, setLayout] = useState<LayoutRectangle | undefined>();

  const handleLayout = (event: LayoutChangeEvent) => {
    setLayout(event.nativeEvent.layout);
  };

  function handleClose() {
    editorRef.current?.closeExcalidrawModal();
  }

  const setExcalidrawData = useExternalEditorStore(
    (state) => state.setExcalidrawData,
  );

  const onChange = (
    elements: ExcalidrawInitialElements,
    appState: AppState,
    files: BinaryFiles,
  ) => {
    setExcalidrawData({ elements, files, appState });
  };

  const { bottom } = useSafeAreaInsets();

  return (
    <View className="flex-1">
      <View className="flex-1 bg-black" onLayout={handleLayout}>
        {layout && (
          <ExcalidrawModalContent
            width={layout.width}
            height={layout.height + bottom}
            initialAppState={appState}
            initialFiles={files}
            initialElements={elements}
            onChange={onChange}
          />
        )}
      </View>
      <View className="flex-row bg-black" style={{ paddingBottom: bottom }}>
        <Button
          className="flex-1 p-4 m-2 bg-neutral-600 rounded-lg"
          title="Cancel"
          onPress={handleClose}
        />
        <Button
          className="flex-1 p-4 m-2 bg-primary rounded-lg"
          title={nodeKey ? "Update" : "Save"}
          onPress={() => {
            nodeKey
              ? editorRef?.current?.updateExcalidrawData(
                  JSON.stringify({
                    nodeKey,
                    excalidrawData: { elements, files, appState },
                  }),
                )
              : editorRef?.current?.addExcalidrawNode(
                  JSON.stringify({
                    elements,
                    files,
                    appState,
                  }),
                );
          }}
        />
      </View>
    </View>
  );
}

export function ExcalidrawModal({ editorRef }: ToolbarProps) {
  const { isModifyingExcalidraw } = useToolbarState();
  if (!isModifyingExcalidraw) {
    return null;
  }

  return <ExcalidrawComponent editorRef={editorRef} />;
}
