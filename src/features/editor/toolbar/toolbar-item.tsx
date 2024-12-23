import { useIconColor } from "@/src/hooks/theme/useIconColor";
import Icon from "@expo/vector-icons/MaterialIcons";
import { ComponentProps } from "react";
import Button from "../../core/button";
import { View } from "react-native";
import { cn } from "@/src/utilities/cn";
import { EditorState, useToolbarState } from "../useToolbarState";

type ToolbarItemProps = {
  icon: ComponentProps<typeof Icon>["name"];
  onPress: () => void;
} & (
  | { name: keyof EditorState; evaluation?: never }
  | {
      name?: never;
      evaluation: (state: EditorState) => boolean;
    }
);

export const ToolbarItem = ({
  icon,
  onPress,
  name,
  evaluation,
}: ToolbarItemProps) => {
  const isActive = useToolbarState((state) =>
    name ? state[name] : evaluation(state),
  );
  function handlePress() {
    onPress();
  }
  return (
    <ToolbarIcon icon={icon} handlePress={handlePress} isActive={!!isActive} />
  );
};

type ToolbarIconProps = {
  icon: ComponentProps<typeof Icon>["name"];
  handlePress: () => void;
  isActive?: boolean;
  className?: string;
};

export function ToolbarIcon({
  icon,
  handlePress,
  isActive = false,
  className = "",
}: ToolbarIconProps) {
  const iconColor = useIconColor();
  return (
    <View
      className={cn(
        "p-2 m-1 rounded-lg",
        isActive && "bg-neutral-500",
        className,
      )}
    >
      <Button
        icon={<Icon name={icon} size={24} color={iconColor} />}
        onPress={handlePress}
      />
    </View>
  );
}
