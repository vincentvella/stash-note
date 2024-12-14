import { View, Text } from "react-native";
import { supabase } from "@/src/db/SupaLegend";
import Button from "@/src/features/core/button";
import { useSession } from "@/src/auth/session-context";
import { useRouter } from "expo-router";
import { Image } from "@/src/features/core/image";

export default function Account() {
  const session = useSession();
  const router = useRouter();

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
      <Text className="text-neutral-50 text-2xl font-system mt-4">
        {user?.user_metadata?.name}
      </Text>
      <Text className="text-neutral-50 text-2xl font-system mt-4">
        {user?.user_metadata?.email}
      </Text>
      <Button
        title="Sign Out"
        className="m-4"
        onPress={async () => {
          await supabase.auth.signOut();
          router.navigate("/");
        }}
      />
    </View>
  );
}
