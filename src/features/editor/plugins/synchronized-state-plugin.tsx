import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useEffect, useRef } from "react";

type SynchronizedStatePluginProps = {
  value?: string;
  lastUpdatedDevice: string | null;
  currentDeviceId: string;
};

export default function SynchronizedStatePlugin({
  value,
  lastUpdatedDevice,
  currentDeviceId,
}: SynchronizedStatePluginProps) {
  const [editor] = useLexicalComposerContext();
  const hasSetInitialValue = useRef(false);

  useEffect(() => {
    if (!value) {
      return;
    }
    if (!hasSetInitialValue.current) {
      hasSetInitialValue.current = true;
      const initialEditorState = editor.parseEditorState(value);
      editor.setEditorState(initialEditorState, { tag: "initial" });
    } else if (lastUpdatedDevice !== currentDeviceId) {
      const initialEditorState = editor.parseEditorState(value);
      editor.setEditorState(initialEditorState, { tag: "sync" });
    }
  }, [value]);

  return null;
}
