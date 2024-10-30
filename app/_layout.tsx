import "../global.css";
import { useFonts } from "expo-font";
import Icon from "@expo/vector-icons/Ionicons";
import { Link, Stack, useGlobalSearchParams, useRouter } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "react-native-reanimated";
import { ThemeProvider } from "@react-navigation/native";
import { useReactNavigationTheme } from "@/src/hooks/theme/useReactNavigationTheme";
import { ThemeContextProvider } from "@/src/hooks/theme/ThemeContext";
import {
  CustomBackHeaderButtonProps,
  HeaderButtonProps,
} from "@/src/types/navigation";
import { ActivityIndicator, View } from "react-native";
import { useEditorStore } from "@/src/features/editor/state";
import * as DropdownMenu from "zeego/dropdown-menu";
import { deleteNote } from "@/src/db/SupaLegend";
import { observer } from "@legendapp/state/react";
import { NoteNormalizer } from "@/src/features/notes/NoteNormalizer";

SplashScreen.preventAutoHideAsync();

function AddIcon({ tintColor }: HeaderButtonProps) {
  return (
    <Link href="/new">
      <Icon name="add" size={24} color={tintColor} />
    </Link>
  );
}

function EditorIcons({ tintColor }: HeaderButtonProps) {
  const syncing = useEditorStore(
    (state) => state.syncingTitle || state.syncingText,
  );
  const id = useEditorStore((state) => state.activeId);
  return (
    <View className="flex-row items-center gap-1">
      {syncing && <ActivityIndicator color={tintColor} />}
      <Link href={`preview/${id}`}>
        <Icon name="reader-sharp" size={24} color={tintColor} />
      </Link>
    </View>
  );
}

function PreviewEditNote({ tintColor }: HeaderButtonProps) {
  const syncing = useEditorStore(
    (state) => state.syncingTitle || state.syncingText,
  );
  const id = useEditorStore((state) => state.activeId);
  return (
    <View className="flex-row items-center gap-1">
      {syncing && <ActivityIndicator color={tintColor} />}
      <Link href={`note/${id}/preview`}>
        <Icon name="reader-sharp" size={24} color={tintColor} />
      </Link>
    </View>
  );
}

function CustomBackButton({ tintColor, href }: CustomBackHeaderButtonProps) {
  const id = useEditorStore((state) => state.activeId);
  const parentId = useEditorStore((state) => state.activeParentId);
  return (
    <Link href={href(id, parentId)}>
      <Icon name="chevron-back" size={24} color={tintColor} />
    </Link>
  );
}

function ViewOptions({ tintColor }: HeaderButtonProps) {
  const { id } = useGlobalSearchParams();
  const { navigate } = useRouter();
  const handleEdit = () => {
    navigate(`/note/${id}/edit`);
  };
  const handleDelete = () => {
    deleteNote(id as string);
    navigate("/");
  };
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <Icon name="ellipsis-vertical" size={24} color={tintColor} />
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item key="edit" onSelect={handleEdit}>
          <DropdownMenu.ItemTitle>Edit</DropdownMenu.ItemTitle>
        </DropdownMenu.Item>
        <DropdownMenu.Item key="delete" destructive onSelect={handleDelete}>
          <DropdownMenu.ItemTitle>Delete</DropdownMenu.ItemTitle>
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}

const RootLayout = observer(() => {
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
      <NoteNormalizer />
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
          options={{
            headerTitle: "New Note",
            headerRight: EditorIcons,
            gestureEnabled: false,
            headerLeft: (props) => (
              <CustomBackButton href={() => "/"} {...props} />
            ),
          }}
        />
        <Stack.Screen
          name="preview/[id]"
          options={{ headerTitle: "Preview" }}
        />
        <Stack.Screen
          name="note/[id]"
          options={{
            headerTitle: "",
            headerRight: ViewOptions,
            headerBackTitle: "Notes",
          }}
        />
        <Stack.Screen
          name="note/[id]/[child]"
          options={{ headerTitle: "", headerRight: ViewOptions }}
        />
        <Stack.Screen
          name="note/[id]/edit/index"
          options={{
            headerTitle: "Edit Note",
            headerRight: PreviewEditNote,
            gestureEnabled: false,
            headerLeft: (props) => (
              <CustomBackButton href={(id) => `note/${id}`} {...props} />
            ),
          }}
        />
        <Stack.Screen
          name="note/[id]/edit/newChild"
          options={{
            headerTitle: "Edit Note",
            headerRight: PreviewEditNote,
            gestureEnabled: false,
            headerLeft: (props) => (
              <CustomBackButton href={(id) => `note/${id}/edit`} {...props} />
            ),
          }}
        />
        <Stack.Screen
          name="note/[id]/preview"
          options={{ headerTitle: "Preview" }}
        />
        <Stack.Screen name="+not-found" />
      </Stack>
    </ThemeProvider>
  );
});

export default function App() {
  return (
    <ThemeContextProvider>
      <RootLayout />
    </ThemeContextProvider>
  );
}
