import { SafeAreaView } from "react-native-safe-area-context";
import { NoteList } from "@/src/features/notes/NoteList";
import Auth from "@/src/auth/auth";
import { useMaybeSession } from "@/src/auth/session-context";

const App = () => {
  const session = useMaybeSession();

  return (
    <SafeAreaView className="flex-1" edges={["bottom"]}>
      {session && session.user ? <NoteList /> : <Auth />}
    </SafeAreaView>
  );
};

export default App;
