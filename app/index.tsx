import { SafeAreaView } from "react-native-safe-area-context";
import { NoteList } from "@/src/features/notes/NoteList";

const App = () => (
  <SafeAreaView className="flex-1" edges={["bottom"]}>
    <NoteList />
  </SafeAreaView>
);

export default App;
