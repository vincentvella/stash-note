import { createClient } from "@supabase/supabase-js";
import { Database } from "./database.types";
import { observable } from "@legendapp/state";
import { syncedSupabase } from "@legendapp/state/sync-plugins/supabase";
import "react-native-get-random-values";
import { v4 as uuidv4 } from "uuid";
import { configureSynced } from "@legendapp/state/sync";
import { observablePersistAsyncStorage } from "@legendapp/state/persist-plugins/async-storage";
import { usePreventRemove } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";
import { useNavigation } from "expo-router";
import { LargeSecureStore } from "../auth/secure-store";

export const supabase = createClient<Database>(
  process.env.EXPO_PUBLIC_SUPABASE_URL ?? "",
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? "",
  {
    auth: {
      storage: new LargeSecureStore(),
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  },
);

// Provide a function to generate ids locally
const generateId = () => uuidv4();

// Create a configured sync function
const customSynced = configureSynced(syncedSupabase, {
  // Use React Native Async Storage
  persist: {
    plugin: observablePersistAsyncStorage({
      AsyncStorage,
    }),
  },
  generateId,
  supabase,
  changesSince: "all",
  fieldCreatedAt: "created_at",
  fieldUpdatedAt: "updated_at",
});

export const notes$ = observable(
  customSynced({
    supabase,
    collection: "notes",
    select: (from) => from.select("*"),
    actions: ["read", "create", "update", "delete"],
    realtime: true,
    // Persist data and pending changes locally
    persist: {
      name: "notes",
      retrySync: true, // Persist pending changes and retry
    },
    retry: {
      infinite: true, // Retry changes with exponential backoff
    },
  }),
);

export function createDraft(userId: string | undefined, parentId?: string) {
  if (!userId) {
    return undefined;
  }
  const id = generateId();
  notes$[id].assign({
    id,
    draft: true,
    parent_id: parentId,
    user_id: userId,
  });
  return id;
}

function checkIfEmpty(text: string | null | undefined) {
  return text === null || text === undefined || text === "";
}

export function deleteDraftIfEmpty(id: string) {
  const note = notes$[id].get();
  if (!note) {
    return false;
  }
  if (checkIfEmpty(note.text) && checkIfEmpty(note.title)) {
    deleteNote(id);
    return true;
  }
  return false;
}

export function useHandleCloseNote(id: string | undefined) {
  const navigation = useNavigation();
  const note = id ? notes$[id].get() : undefined;
  const isEmpty = checkIfEmpty(note?.title);

  usePreventRemove(isEmpty, ({ data }) => {
    if (!note) {
      return;
    }
    if (id) {
      if (deleteDraftIfEmpty(id)) {
        return navigation.dispatch(data.action);
      }
      if (checkIfEmpty(note.title)) {
        Alert.alert(
          "No title entered",
          "Please enter a title to save this note",
          [
            {
              text: "Edit",
              onPress: () => {},
              style: "cancel",
            },
            {
              text: "Discard",
              style: "destructive",
              onPress: () => {
                deleteNote(id);
                return navigation.dispatch(data.action);
              },
            },
          ],
          { cancelable: false },
        );
        return;
      }
      convertToNote(id);
    }
    return navigation.dispatch(data.action);
  });
}

export function updateNoteField(
  id: string,
  field: "title" | "text",
  value: string,
) {
  notes$[id][field].set(value);
}

export function convertToNote(id: string) {
  notes$[id].draft.set(false);
}

export function deleteNote(id: string) {
  notes$[id].delete();
}
