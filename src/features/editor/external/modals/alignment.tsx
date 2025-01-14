import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EditorState, useToolbarState } from "../../useToolbarState";
import { ToolbarRef } from "../../plugins/toolbar-plugin";
import { runOnJS } from "react-native-reanimated";
import { useKeyboardHandler } from "react-native-keyboard-controller";
import { useState } from "react";
import { ToolbarIcon } from "../toolbar-item";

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
        <ToolbarIcon icon={icon} handlePress={handlePress} />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        insets={{ bottom: height + 52 }}
        className="bg-neutral-900 -ml-1"
      >
        <DropdownMenuItem key="1">
          <ToolbarIcon icon={bottomIcon} handlePress={handleBottomIconPress} />
        </DropdownMenuItem>
        <DropdownMenuItem key="2">
          <ToolbarIcon
            icon="format-align-right"
            handlePress={() => editorRef?.current?.alignRight()}
          />
        </DropdownMenuItem>
        <DropdownMenuItem key="3">
          <ToolbarIcon
            icon="format-align-justify"
            handlePress={() => editorRef?.current?.justify()}
          />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
