import { useIconColor } from "@/src/hooks/theme/useIconColor";
import Icon from "@expo/vector-icons/MaterialIcons";
import { ComponentProps, useState } from "react";
import Button from "../../core/button";
import { View } from "react-native";
import { cn } from "@/src/utilities/cn";
import { EditorState, useToolbarState } from "../store";

type ExtractState<S> = S extends {
  getState: () => infer T;
}
  ? T
  : never;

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
  const iconColor = useIconColor();
  return (
    <View className={cn("p-2 m-1 rounded-lg", isActive && "bg-neutral-500")}>
      <Button
        icon={<Icon name={icon} size={24} color={iconColor} />}
        onPress={handlePress}
      />
    </View>
  );
};
