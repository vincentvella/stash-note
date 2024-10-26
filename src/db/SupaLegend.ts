import { createClient } from "@supabase/supabase-js";
import { Database } from "./database.types";
import { observable } from "@legendapp/state";
import { syncedSupabase } from "@legendapp/state/sync-plugins/supabase";
import "react-native-get-random-values";
import { v4 as uuidv4 } from "uuid";
import { configureSynced } from "@legendapp/state/sync";
import { observablePersistAsyncStorage } from "@legendapp/state/persist-plugins/async-storage";
import AsyncStorage from "@react-native-async-storage/async-storage";

const supabase = createClient<Database>(
  process.env.EXPO_PUBLIC_SUPABASE_URL ?? "",
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? "",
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
  changesSince: "last-sync",
  fieldCreatedAt: "created_at",
  fieldUpdatedAt: "updated_at",
  // Optionally enable soft deletes
  fieldDeleted: "deleted",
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

export function addNote(
  id: string,
  title: string,
  text: string,
  parentId?: string,
) {
  // Add keyed by id to the notes$ observable to trigger a create in Supabase
  notes$[id].assign({
    id,
    title,
    text,
    draft: false,
    parent_id: parentId,
  });
}

export function createDraft(parentId?: string) {
  const id = generateId();
  notes$[id].assign({
    id,
    draft: true,
    parent_id: parentId,
  });
  return id;
}

function checkIfEmpty(text: string | null | undefined) {
  return text === null || text === undefined || text === "";
}

export function deleteDraftIfEmpty(id: string) {
  if (
    checkIfEmpty(notes$[id].text.get()) &&
    checkIfEmpty(notes$[id].title.get())
  ) {
    deleteNote(id);
  }
}

export function updateNote(id: string, title: string, text: string) {
  notes$[id].title.set(title);
  notes$[id].text.set(text);
}

export function updateNoteField(
  id: string,
  field: "title" | "text",
  value: string,
) {
  notes$[id][field].set(value);
}

export async function deleteNote(id: string) {
  await supabase.from("notes").delete({ count: "exact" }).eq("id", id);
  return;
}
