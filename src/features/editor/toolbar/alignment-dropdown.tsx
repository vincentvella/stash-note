import Icon from "@expo/vector-icons/MaterialIcons";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { View } from "react-native";
import Button from "../../core/button";
import { useIconColor } from "@/src/hooks/theme/useIconColor";
import { EditorState, useToolbarState } from "../store";
import { ToolbarRef } from "../plugins/toolbar-plugin";
import { runOnJS } from "react-native-reanimated";
import { useKeyboardHandler } from "react-native-keyboard-controller";
import { useState } from "react";

function getCurrentAlignment(state: EditorState["elementFormat"]) {
  switch (state) {
    case "left":
      return "format-align-left";
    case "center":
      return "format-align-center";
    case "right":
      return "format-align-right";
    case "justify":
      return "format-align-justify";
    default:
      return "format-align-left";
  }
}

type AlignmentDropdownProps = {
  editorRef: React.RefObject<ToolbarRef>;
};

export function AlignmentDropdown({ editorRef }: AlignmentDropdownProps) {
  function handlePress() {}
  const iconColor = useIconColor();
  const currentFormat = useToolbarState((state) => state.elementFormat);
  const icon = getCurrentAlignment(currentFormat);

  const [height, setHeight] = useState(0);
  useKeyboardHandler(
    {
      onMove: (e) => {
        "worklet";
        runOnJS(setHeight)(e.height);
      },
    },
    [],
  );

  const bottomIcon =
    currentFormat === "left" ? "format-align-center" : "format-align-left";
  const handleBottomIconPress = () =>
    currentFormat === "left"
      ? editorRef?.current?.alignCenter()
      : editorRef?.current?.alignLeft();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <View className="p-2 m-1 rounded-lg">
          <Button
            icon={<Icon name={icon} size={24} color={iconColor} />}
            onPress={handlePress}
          />
        </View>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        insets={{ bottom: height + 52 }}
        className="bg-neutral-900 -ml-1"
      >
        <DropdownMenuItem key="1">
          <View className="p-2 m-1 rounded-lg">
            <Button
              icon={<Icon name={bottomIcon} size={24} color={iconColor} />}
              onPress={handleBottomIconPress}
            />
          </View>
        </DropdownMenuItem>
        <DropdownMenuItem key="2">
          <View className="p-2 m-1 rounded-lg">
            <Button
              icon={
                <Icon name="format-align-right" size={24} color={iconColor} />
              }
              onPress={() => editorRef?.current?.alignRight()}
            />
          </View>
        </DropdownMenuItem>
        <DropdownMenuItem key="3">
          <View className="p-2 m-1 rounded-lg">
            <Button
              icon={
                <Icon name="format-align-justify" size={24} color={iconColor} />
              }
              onPress={() => editorRef?.current?.justify()}
            />
          </View>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
