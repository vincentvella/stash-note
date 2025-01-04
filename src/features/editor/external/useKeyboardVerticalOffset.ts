import { useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function useKeyboardVerticalOffset() {
  const { top } = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const headerHeight = isLandscape ? 32 : 36;
  const keyboardVerticalOffset = headerHeight + top;

  return keyboardVerticalOffset;
}
