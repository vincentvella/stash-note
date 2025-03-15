import { ScrollView } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { ToolbarIcon } from "./toolbar-item";
import { ToolbarProps } from "./types";
import { useExternalEditorStore } from "./useExternalEditorStore";
import { supabase } from "@/src/db/SupaLegend";
import { decode } from "base64-arraybuffer";
import { useSession } from "@/src/auth/session-context";
import { v4 as uuidv4 } from "uuid";
import ExcalidrawIcon from "./assets/excalidraw";

async function uploadFile(
  filePath: string,
  base64: string,
  contentType: string,
) {
  const { data, error } = await supabase.storage
    .from("note_images")
    .upload(filePath, decode(base64), { contentType });
  if (error) {
    // Handle error
    console.error(error);
  } else {
    // Handle success
    return data.fullPath;
  }
}

export const Toolbar = ({ editorRef }: ToolbarProps) => {
  const session = useSession();
  const toggleUploadingImage = useExternalEditorStore(
    (state) => state.toggleUploadingImage,
  );
  const setIsFormatting = useExternalEditorStore(
    (state) => state.handleFormatting,
  );
  const toggleMetaMenu = useExternalEditorStore(
    (state) => state.toggleMetaMenu,
  );
  const toggleGif = useExternalEditorStore((state) => state.toggleGifSelection);
  const resetExcalidrawData = useExternalEditorStore(
    (state) => state.resetExcalidrawData,
  );
  function handleModifyExcalidraw() {
    resetExcalidrawData();
    editorRef?.current?.openExcalidrawModal();
  }

  const pickImageAsync = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
      base64: true,
    });
    toggleUploadingImage();

    // Upload file using standard upload
    if (!result.canceled) {
      const image = result.assets[0];
      const fileName = `${session.user.id}/${uuidv4()}${new Date().getTime()}${mapMimeTypeToExtension(image.mimeType)}`;
      if (image.base64) {
        const upload = await uploadFile(
          fileName,
          image.base64,
          image.mimeType ?? "image/jpeg",
        );
        const url = `${process.env.EXPO_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${upload}`;
        editorRef?.current?.addImage(url);
        toggleUploadingImage();
      }
    } else {
      toggleUploadingImage();
    }
  };
  return (
    <>
      <ScrollView className="bg-neutral-900 p-1" horizontal>
        <ToolbarIcon icon="rtt" handlePress={setIsFormatting} />
        <ToolbarIcon icon="image" handlePress={pickImageAsync} />
        <ToolbarIcon icon="keyboard-command" handlePress={toggleMetaMenu} />
        <ToolbarIcon iconSize={40} icon="gif" handlePress={toggleGif} />
        <ExcalidrawIcon onPress={handleModifyExcalidraw} />
      </ScrollView>
    </>
  );
};

function mapMimeTypeToExtension(mimeType: string | undefined): string {
  if (!mimeType) {
    return "";
  }
  const extensionMap: Record<string, string> = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/gif": ".gif",
    "image/webp": ".webp",
    "image/svg+xml": ".svg",
    "video/mp4": ".mp4",
    "video/quicktime": ".mov",
    "video/ogg": ".ogv",
    "video/webm": ".webm",
  };
  return extensionMap[mimeType] || "";
}
