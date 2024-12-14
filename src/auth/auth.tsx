import { View, AppState, Text } from "react-native";
import { supabase } from "@/src/db/SupaLegend";
import Icon from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import Button from "@/src/features/core/button";
import { makeRedirectUri } from "expo-auth-session";
import * as QueryParams from "expo-auth-session/build/QueryParams";
import * as WebBrowser from "expo-web-browser";
import * as Linking from "expo-linking";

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

const performOAuth = async () => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "github",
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
  const url = Linking.useURL();
  if (url) {
    createSessionFromUrl(url);
  }

  return (
    <View className="flex-1 items-center justify-center">
      <Image
        source={require("../../assets/icon-transparent.png")}
        className="h-52 w-52"
      />
      <Text className="text-neutral-50 text-2xl font-system my-4">Sign In</Text>
      <Button onPress={performOAuth}>
        <Icon name="logo-github" size={40} color="#fff" />
      </Button>
    </View>
  );
}
