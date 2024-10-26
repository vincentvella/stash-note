import "../global.css";
import { useFonts } from "expo-font";
import Icon from "@expo/vector-icons/Ionicons";
import { Link, Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "react-native-reanimated";
import { ThemeProvider } from "@react-navigation/native";
import { useReactNavigationTheme } from "@/src/hooks/theme/useReactNavigationTheme";
import { ThemeContextProvider } from "@/src/hooks/theme/ThemeContext";
import { HeaderButtonProps } from "@/src/types/navigation";
import { ActivityIndicator, View } from "react-native";
import { useEditorStore } from "@/src/features/editor/state";

SplashScreen.preventAutoHideAsync();

function AddIcon({ tintColor }: HeaderButtonProps) {
  return (
    <Link href="/new">
      <Icon name="add" size={24} color={tintColor} />
    </Link>
  );
}

function PreviewIcon({ tintColor }: HeaderButtonProps) {
  const syncing = useEditorStore(
    (state) => state.syncingTitle || state.syncingText,
  );
  const id = useEditorStore((state) => state.activeId);
  return (
    <View className="flex-row items-center gap-1">
      {syncing && <ActivityIndicator color={tintColor} />}
      <Link href={`/preview/${id}`}>
        <Icon name="reader-sharp" size={24} color={tintColor} />
      </Link>
    </View>
  );
}

function RootLayout() {
  const theme = useReactNavigationTheme();

  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <ThemeProvider value={theme}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            headerTitle: "StashNote",
            headerRight: AddIcon,
          }}
        />
        <Stack.Screen
          name="new"
          options={{ headerTitle: "New Note", headerRight: PreviewIcon }}
        />

        <Stack.Screen name="preview/[id]" />
        <Stack.Screen name="+not-found" />
      </Stack>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <ThemeContextProvider>
      <RootLayout />
    </ThemeContextProvider>
  );
}
