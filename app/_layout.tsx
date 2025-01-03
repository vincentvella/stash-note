import "../global.css";
import { useFonts } from "expo-font";
import Icon from "@expo/vector-icons/Ionicons";
import {
  Link,
  Stack,
  useGlobalSearchParams,
  useNavigationContainerRef,
  useRouter,
} from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "react-native-reanimated";
import { ThemeProvider } from "@react-navigation/native";
import { useReactNavigationTheme } from "@/src/hooks/theme/useReactNavigationTheme";
import { ThemeContextProvider } from "@/src/hooks/theme/ThemeContext";
import { HeaderButtonProps } from "@/src/types/navigation";
import { ActivityIndicator, Platform, View } from "react-native";
import { useEditorStore } from "@/src/features/editor/useEditorStore";
import * as DropdownMenu from "zeego/dropdown-menu";
import { deleteNote } from "@/src/db/SupaLegend";
import { observer } from "@legendapp/state/react";
import { NoteNormalizer } from "@/src/features/notes/NoteNormalizer";
import { useReactNavigationDevTools } from "@dev-plugins/react-navigation";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SessionProvider, useMaybeSession } from "@/src/auth/session-context";
import { PortalHost } from "@rn-primitives/portal";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { registerDevice } from "@/lib/registration/device-id";

registerDevice();

SplashScreen.preventAutoHideAsync();

function AddIcon({ tintColor }: HeaderButtonProps) {
  const session = useMaybeSession();
  if (!session) {
    return null;
  }
  return (
    <View className="flex-row items-center justify-center gap-4">
      {Platform.OS === "android" && (
        <Link href="/account">
          <Icon name="person-circle-outline" size={24} color={tintColor} />
        </Link>
      )}
      <Link href="/new">
        <Icon name="add" size={24} color={tintColor} />
      </Link>
    </View>
  );
}

function ProfileIcon({ tintColor }: HeaderButtonProps) {
  const session = useMaybeSession();
  if (!session || Platform.OS === "android") {
    return null;
  }
  return (
    <Link href="/account">
      <Icon name="person-circle-outline" size={24} color={tintColor} />
    </Link>
  );
}

function CustomBackButton({ tintColor }: HeaderButtonProps) {
  const { back } = useRouter();
  return (
    <Icon name="chevron-back" size={24} color={tintColor} onPress={back} />
  );
}

type ViewOptionsProps = HeaderButtonProps & { noEllipsis?: boolean };

function ViewOptions({ tintColor, noEllipsis = false }: ViewOptionsProps) {
  const isEditing = useEditorStore((state) => state.isEditing());
  const onLeaveEditor = useEditorStore((state) => state.onLeaveEditor);
  const syncing = useEditorStore(
    (state) => state.syncingTitle || state.syncingText,
  );
  const { id, child } = useGlobalSearchParams();
  const { back } = useRouter();
  const handleDelete = () => {
    if (child) {
      deleteNote(child as string);
    } else {
      deleteNote(id as string);
    }
    back();
    if (child) {
      back();
    }
  };
  return (
    <>
      <ActivityIndicator
        color={tintColor}
        style={{ opacity: syncing ? 1 : 0 }}
      />
      <Icon
        name="checkmark"
        size={24}
        color={tintColor}
        style={{ opacity: isEditing ? 1 : 0 }}
        onPress={onLeaveEditor}
      />
      {!noEllipsis && (
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>
            <Icon name="ellipsis-vertical" size={24} color={tintColor} />
          </DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item key="delete" destructive onSelect={handleDelete}>
              <DropdownMenu.ItemTitle>Delete</DropdownMenu.ItemTitle>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      )}
    </>
  );
}

const RootLayout = observer(() => {
  const theme = useReactNavigationTheme();
  const navigationRef = useNavigationContainerRef();

  useReactNavigationDevTools(navigationRef);

  const [loaded] = useFonts({
    "SpaceMono-Bold": require("../assets/fonts/SpaceMono-Bold.ttf"),
    "SpaceMono-BoldItalic": require("../assets/fonts/SpaceMono-BoldItalic.ttf"),
    "SpaceMono-Italic": require("../assets/fonts/SpaceMono-Italic.ttf"),
    "SpaceMono-Regular": require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hide();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <KeyboardProvider>
      <SessionProvider>
        <GestureHandlerRootView>
          <ThemeProvider value={theme}>
            <NoteNormalizer />
            <Stack>
              <Stack.Screen
                name="index"
                getId={() => `index`}
                options={{
                  headerTitle: "StashNote",
                  headerRight: AddIcon,
                  headerLeft: ProfileIcon,
                }}
              />
              <Stack.Screen
                name="account"
                options={{
                  headerTitle: "Account",
                  headerBackTitle: "Notes",
                }}
              />
              <Stack.Screen
                name="note/[id]"
                getId={({ params }) => `note/${params?.id}`}
                options={{
                  headerTitle: "",
                  headerRight: ViewOptions,
                  headerBackTitle: "Notes",
                }}
              />
              <Stack.Screen
                name="note/[id]/[child]"
                getId={({ params }) => `note/${params?.id}/${params?.child}`}
                options={{
                  headerTitle: "",
                  headerRight: ViewOptions,
                }}
              />
              {/* Create New Notes */}
              <Stack.Screen
                name="new"
                getId={() => `new`}
                options={{
                  headerTitle: "New Note",
                  headerRight: (props) => <ViewOptions {...props} noEllipsis />,
                  gestureEnabled: false,
                  headerLeft: (props) => <CustomBackButton {...props} />,
                }}
              />
              <Stack.Screen
                name="note/[id]/edit/newChild"
                getId={({ params }) => `note/${params?.id}/edit/newChild`}
                options={{
                  headerTitle: "Edit Note",
                  headerRight: (props) => <ViewOptions {...props} noEllipsis />,
                  gestureEnabled: false,
                  headerLeft: (props) => <CustomBackButton {...props} />,
                }}
              />
              <Stack.Screen name="+not-found" />
            </Stack>
            <PortalHost />
          </ThemeProvider>
        </GestureHandlerRootView>
      </SessionProvider>
    </KeyboardProvider>
  );
});

export default function App() {
  return (
    <ThemeContextProvider>
      <RootLayout />
    </ThemeContextProvider>
  );
}
