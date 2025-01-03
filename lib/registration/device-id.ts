import "react-native-get-random-values";
import { v4 as uuidv4 } from "uuid";
import { storage } from "../storage";

export const DEVICE_ID_KEY = "DEVICE_ID";

export async function registerDevice() {
  let uuid = uuidv4();
  let fetchUUID = storage.getString(DEVICE_ID_KEY);
  //if user has already signed up prior
  if (fetchUUID) {
    uuid = fetchUUID;
  }
  storage.set(DEVICE_ID_KEY, uuid);
}

export function getDeviceId(): string {
  return storage.getString(DEVICE_ID_KEY) ?? "";
}
