import { View, AppState, Platform } from "react-native";
import { supabase } from "@/src/db/SupaLegend";
import Icon from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import Button from "@/src/features/core/button";
import { makeRedirectUri } from "expo-auth-session";
import * as QueryParams from "expo-auth-session/build/QueryParams";
import * as WebBrowser from "expo-web-browser";
import * as Linking from "expo-linking";
import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import { Text } from "@/src/features/core/text";
import { useIconColor } from "@/src/hooks/theme/useIconColor";

WebBrowser.maybeCompleteAuthSession(); // required for web only
const redirectTo = makeRedirectUri({ path: "/auth" });

const createSessionFromUrl = async (url: string) => {
  const { params, errorCode } = QueryParams.getQueryParams(url);

  if (errorCode) throw new Error(errorCode);
  const { access_token, refresh_token } = params;

  if (!access_token) return;

  const { data, error } = await supabase.auth.setSession({
    access_token,
    refresh_token,
  });
  if (error) throw error;
  return data.session;
};

const performOAuth = async (provider: "github" | "facebook" | "google") => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo,
      skipBrowserRedirect: true,
    },
  });

  if (error) throw error;

  const res = await WebBrowser.openAuthSessionAsync(
    data?.url ?? "",
    redirectTo,
  );

  if (res.type === "success") {
    const { url } = res;
    await createSessionFromUrl(url);
  }
};

// Tells Supabase Auth to continuously refresh the session automatically if
// the app is in the foreground. When this is added, you will continue to receive
// `onAuthStateChange` events with the `TOKEN_REFRESHED` or `SIGNED_OUT` event
// if the user's session is terminated. This should only be registered once.
AppState.addEventListener("change", (state) => {
  if (state === "active") {
    supabase.auth.startAutoRefresh();
  } else {
    supabase.auth.stopAutoRefresh();
  }
});

export default function Auth() {
  GoogleSignin.configure({
    scopes: [
      "https://www.googleapis.com/auth/userinfo.email",
      "https://www.googleapis.com/auth/userinfo.profile",
    ],
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
  });
  const url = Linking.useURL();
  if (url) {
    createSessionFromUrl(url);
  }

  async function handleGoogleSignIn() {
    if (Platform.OS === "web") {
      await performOAuth("google");
      return;
    }
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      if (userInfo?.data?.idToken) {
        const { data, error } = await supabase.auth.signInWithIdToken({
          provider: "google",
          token: userInfo.data.idToken,
        });
        console.log(error, data);
      } else {
        throw new Error("no ID token present!");
      }
    } catch (error: any) {
      console.log(error);
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        // user cancelled the login flow
      } else if (error.code === statusCodes.IN_PROGRESS) {
        // operation (e.g. sign in) is in progress already
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        // play services not available or outdated
      } else {
        // some other error happened
      }
    }
  }

  const iconColor = useIconColor();

  return (
    <View className="flex-1 items-center justify-center">
      <Image
        source={require("../../assets/icon-transparent.png")}
        className="h-52 w-52"
      />
      <Text className="text-2xl my-4">Sign In</Text>
      <View className="flex-row items-center justify-center gap-4">
        <Button onPress={() => performOAuth("github")}>
          <Icon name="logo-github" size={40} color={iconColor} />
        </Button>
        <Button onPress={() => performOAuth("facebook")}>
          <Icon name="logo-facebook" size={40} color={iconColor} />
        </Button>
        <Button onPress={handleGoogleSignIn}>
          <Icon name="logo-google" size={40} color={iconColor} />
        </Button>
      </View>
    </View>
  );
}
