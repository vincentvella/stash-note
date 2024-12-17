import { ScrollView } from "react-native";
import { ToolbarItem } from "./toolbar-item";
import { ToolbarRef } from "../plugins/toolbar-plugin";

type ToolbarProps = {
  editorRef: React.RefObject<ToolbarRef>;
};

export const Toolbar = ({ editorRef }: ToolbarProps) => {
  return (
    <ScrollView className="bg-neutral-900" horizontal>
      <ToolbarItem
        icon="format-bold"
        onPress={() => editorRef?.current?.bold()}
      />
      <ToolbarItem
        icon="format-italic"
        onPress={() => editorRef?.current?.italic()}
      />
      <ToolbarItem
        icon="format-underlined"
        onPress={() => editorRef?.current?.underline()}
      />
      <ToolbarItem
        icon="format-strikethrough"
        onPress={() => editorRef?.current?.strikethrough()}
      />
      <ToolbarItem
        icon="format-align-left"
        onPress={() => editorRef?.current?.alignLeft()}
      />
      <ToolbarItem
        icon="format-align-center"
        onPress={() => editorRef?.current?.alignCenter()}
      />
      <ToolbarItem
        icon="format-align-right"
        onPress={() => editorRef?.current?.alignRight()}
      />
      <ToolbarItem
        icon="format-align-justify"
        onPress={() => editorRef?.current?.justify()}
      />
    </ScrollView>
  );
};
