import { ScrollView, View } from "react-native";
import { ToolbarItem } from "./toolbar-item";
import { ToolbarRef } from "../plugins/toolbar-plugin";
import Icon from "@expo/vector-icons/MaterialIcons";
import Button from "../../core/button";
import { cn } from "@/src/utilities/cn";
import { useIconColor } from "@/src/hooks/theme/useIconColor";
import { AlignmentDropdown } from "./alignment-dropdown";

type ToolbarProps = {
  editorRef: React.RefObject<ToolbarRef>;
};

export const Toolbar = ({ editorRef }: ToolbarProps) => {
  const iconColor = useIconColor();
  function handlePress() {}
  return (
    <ScrollView className="bg-neutral-900 p-1" horizontal>
      <View className={cn("p-2 m-1 rounded-lg", "bg-neutral-500")}>
        <Button
          icon={<Icon name="rtt" size={24} color={iconColor} />}
          onPress={handlePress}
        />
      </View>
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
      <AlignmentDropdown editorRef={editorRef} />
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
