import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useEffect } from "react";

type InitialValuePluginProps = {
  initialValue?: string;
};

export default function InitialValuePlugin({
  initialValue,
}: InitialValuePluginProps) {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    if (!initialValue) {
      return;
    }
    const initialEditorState = editor.parseEditorState(initialValue);
    editor.setEditorState(initialEditorState);
  }, []);

  return null;
}
