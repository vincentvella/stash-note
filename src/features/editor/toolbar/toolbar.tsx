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
        name="isBold"
        icon="format-bold"
        onPress={() => editorRef?.current?.bold()}
      />
      <ToolbarItem
        name="isItalic"
        icon="format-italic"
        onPress={() => editorRef?.current?.italic()}
      />
      <ToolbarItem
        name="isUnderline"
        icon="format-underlined"
        onPress={() => editorRef?.current?.underline()}
      />
      <ToolbarItem
        name="isStrikethrough"
        icon="format-strikethrough"
        onPress={() => editorRef?.current?.strikethrough()}
      />
      <ToolbarItem
        evaluation={(state) => state.elementFormat === "left"}
        icon="format-align-left"
        onPress={() => editorRef?.current?.alignLeft()}
      />
      <ToolbarItem
        evaluation={(state) => state.elementFormat === "center"}
        icon="format-align-center"
        onPress={() => editorRef?.current?.alignCenter()}
      />
      <ToolbarItem
        evaluation={(state) => state.elementFormat === "right"}
        icon="format-align-right"
        onPress={() => editorRef?.current?.alignRight()}
      />
      <ToolbarItem
        evaluation={(state) => state.elementFormat === "justify"}
        icon="format-align-justify"
        onPress={() => editorRef?.current?.justify()}
      />
      <ToolbarItem
        evaluation={(state) => state.blockType === "bullet"}
        icon="format-list-bulleted"
        onPress={() => editorRef?.current?.bulletedList()}
      />
      <ToolbarItem
        evaluation={() => false}
        icon="format-indent-increase"
        onPress={() => editorRef?.current?.indent()}
      />
      <ToolbarItem
        evaluation={() => false}
        icon="format-indent-decrease"
        onPress={() => editorRef?.current?.outdent()}
      />
    </ScrollView>
  );
};
