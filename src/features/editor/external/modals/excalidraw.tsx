import { BottomSheet } from "@/src/features/core/bottom-sheet";
import ExcalidrawModalContent from "../../excalidraw/ui/excalidraw";
import { useEffect, useRef, useState } from "react";
import { useExternalEditorStore } from "../useExternalEditorStore";
import { AppState } from "@excalidraw/excalidraw/types/types";
import { LayoutChangeEvent, LayoutRectangle, View } from "react-native";
import Button from "@/src/features/core/button";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function ExcalidrawPopup() {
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
      <View className="flex-row bg-black" style={{ paddingBottom: bottom }}>
        <Button
          className="flex-1 p-4 m-2 bg-neutral-600 rounded-lg"
          title="Cancel"
          onPress={() => {}}
        />
        <Button
          className="flex-1 p-4 m-2 bg-primary rounded-lg"
          title="Save"
          onPress={() => {}}
        />
      </View>
    </View>
  );
}
