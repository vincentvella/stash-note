import { View } from "react-native";
import { supabase } from "@/src/db/SupaLegend";
import Button from "@/src/features/core/button";
import { useSession } from "@/src/auth/session-context";
import { useRouter } from "expo-router";
import { Image } from "@/src/features/core/image";
import { Text } from "@/src/features/core/text";

export default function Account() {
  const session = useSession();
  const router = useRouter();

  const signOut = async () => {
    await supabase.auth.signOut();
    router.dismissTo("/");
  };

  if (!session) {
    return null;
  }

  const { user } = session;

  return (
    <View className="flex-1 items-center justify-center">
      <Image
        className="rounded-full h-40 w-40 bg-neutral-700"
        contentFit="cover"
        source={{ uri: user?.user_metadata?.avatar_url }}
      />
      <Text className="text-2xl mt-4">{user?.user_metadata?.name}</Text>
      <Text className="text-2xl mt-4">{user?.user_metadata?.email}</Text>
      <Button
        title="Sign Out"
        className="m-4 bg-primary p-4 rounded-xl min-w-56"
        textProps={{ className: "text-xl", light: true, bold: true }}
        onPress={signOut}
      />
    </View>
  );
}
