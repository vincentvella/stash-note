import "../global.css";
import { useFonts } from "expo-font";
import Icon from "@expo/vector-icons/Ionicons";
import {
  Link,
  Stack,
  useLocalSearchParams,
  useNavigationContainerRef,
  useRouter,
} from "expo-router";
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
import { useReactNavigationDevTools } from "@dev-plugins/react-navigation";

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
      <Link href={`note/${id}/preview`}>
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
  const parentId = useEditorStore((state) => state.activeParentId);
  return (
    <View className="flex-row items-center gap-1">
      {syncing && <ActivityIndicator color={tintColor} />}
      <Link
        push
        href={
          parentId ? `note/${parentId}/${id}/preview` : `note/${id}/preview`
        }
      >
        <Icon name="reader-sharp" size={24} color={tintColor} />
      </Link>
    </View>
  );
}

function CustomBackButton({ tintColor }: CustomBackHeaderButtonProps) {
  const { back } = useRouter();
  return (
    <Icon name="chevron-back" size={24} color={tintColor} onPress={back} />
  );
}

function ViewOptions({ tintColor }: HeaderButtonProps) {
  const { id, child } = useLocalSearchParams();
  const { push, back } = useRouter();
  const handleEdit = () => {
    push(child ? `/note/${id}/${child}/edit` : `/note/${id}/edit`);
  };
  const handleDelete = () => {
    deleteNote(id as string);
    back();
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
  const navigationRef = useNavigationContainerRef();

  useReactNavigationDevTools(navigationRef);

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
          name="note/[id]"
          options={{
            headerTitle: "",
            headerRight: ViewOptions,
            headerBackTitle: "Notes",
          }}
        />
        <Stack.Screen
          name="note/[id]/[child]"
          options={{
            headerTitle: "",
            headerRight: (props) => <ViewOptions {...props} />,
          }}
        />
        {/* Create New Notes */}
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
        {/* Edit Existing Notes */}
        <Stack.Screen
          name="note/[id]/edit"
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
          name="note/[id]/[child]/edit"
          options={{
            headerTitle: "",
            headerRight: PreviewEditNote,
          }}
        />
        {/* Preview Link */}
        <Stack.Screen
          name="note/[id]/preview"
          options={{ headerTitle: "Preview" }}
        />
        <Stack.Screen
          name="note/[id]/[child]/preview"
          options={{ headerTitle: "" }}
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
