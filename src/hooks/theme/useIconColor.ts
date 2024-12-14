import { useColorScheme } from "react-native";

export function useIconColor() {
  const colorScheme = useColorScheme();
  return colorScheme === "dark" ? "#fff" : "#000";
}
