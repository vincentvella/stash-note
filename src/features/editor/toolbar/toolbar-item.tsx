import { useIconColor } from "@/src/hooks/theme/useIconColor";
import Icon from "@expo/vector-icons/MaterialIcons";
import { ComponentProps, useState } from "react";
import Button from "../../core/button";
import { View } from "react-native";
import { cn } from "@/src/utilities/cn";

export const ToolbarItem = ({
  icon,
  onPress,
}: {
  icon: ComponentProps<typeof Icon>["name"];
  onPress: () => void;
}) => {
  const [isEnabled, setIsEnabled] = useState(false);
  console.log({ isEnabled });
  function handlePress() {
    setIsEnabled((t) => !t);
    onPress();
  }
  const iconColor = useIconColor();
  return (
    <View className={cn("p-2 m-1 rounded-lg", isEnabled && "bg-neutral-500")}>
      <Button
        icon={<Icon name={icon} size={24} color={iconColor} />}
        onPress={handlePress}
      />
    </View>
  );
};
