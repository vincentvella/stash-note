import { useRef } from "react";
import { BottomSheet } from "@/src/features/core/bottom-sheet";
import { GifSearch } from "../../tenor/gif-search";
import { useExternalEditorStore } from "../useExternalEditorStore";
import { ToolbarRef } from "../../plugins/toolbar-plugin";
import { Gif } from "../../tenor/types";

export default function TenorModal({
  editorRef,
}: {
  editorRef: React.RefObject<ToolbarRef>;
}) {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const isGifSelection = useExternalEditorStore(
    (state) => state.isGifSelection,
  );
  const toggleGifSelection = useExternalEditorStore(
    (state) => state.toggleGifSelection,
  );
  function handleGifSelect(data: Gif) {
    editorRef.current?.addImage(data.media_formats.gif.url);
    bottomSheetRef.current?.close();
  }

  function handleBottomSheetChange(index: number) {
    if (index === -1) {
      toggleGifSelection();
    }
  }

  if (!isGifSelection) {
    return null;
  }

  return (
    <BottomSheet
      backgroundClassName="bg-neutral-900"
      handleIndicatorClassName="bg-zinc-100"
      enablePanDownToClose
      snapPoints={["95%"]}
      ref={bottomSheetRef}
      onChange={handleBottomSheetChange}
    >
      <GifSearch filter="medium" onGifSelect={handleGifSelect} />
    </BottomSheet>
  );
}
