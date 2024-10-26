import { observer } from "@legendapp/state/react";
import { notes$ as _notes$ } from "@/src/db/SupaLegend";
import { SafeAreaView } from "react-native-safe-area-context";
import { NoteList } from "@/src/features/notes/NoteList";

const App = observer(() => {
  return (
    <SafeAreaView className="flex-1" edges={["bottom"]}>
      <NoteList />
    </SafeAreaView>
  );
});

export default App;
