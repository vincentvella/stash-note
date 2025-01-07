import { BottomSheet } from "@/src/features/core/bottom-sheet";
import ExcalidrawModalContent from "../excalidraw/ui/excalidraw";
import { useEffect, useRef, useState } from "react";
import { useExternalEditorStore } from "./useExternalEditorStore";
import { AppState } from "@excalidraw/excalidraw/types/types";
import { LayoutChangeEvent, LayoutRectangle, View } from "react-native";

export function ExcalidrawModal() {
  const {
    elements = [],
    files = {},
    appState = { theme: "dark" } as AppState,
  } = useExternalEditorStore((state) => state.excalidrawData);
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [layout, setLayout] = useState<LayoutRectangle | undefined>();

  function handleBottomSheetChange(index: number) {
    if (index === -1) {
      console.log("close");
      // toggleGifSelection();
    }
  }

  useEffect(() => {
    bottomSheetRef.current?.expand();
  }, []);

  const handleLayout = (event: LayoutChangeEvent) => {
    setLayout(event.nativeEvent.layout);
  };

  return (
    <View className="flex-1" onLayout={handleLayout}>
      {layout && (
        <ExcalidrawModalContent
          width={layout.width}
          height={layout.height}
          initialAppState={appState}
          initialFiles={files}
          initialElements={elements}
          onClose={() => {
            console.log("close");
          }}
          onDelete={() => {
            console.log("delete");
          }}
          onSave={() => {
            console.log("save");
          }}
        />
      )}
    </View>
  );
}
