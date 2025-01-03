import { storage } from "@/lib/storage";
import { SupportedStorage } from "@supabase/supabase-js";
import * as aesjs from "aes-js";
import "react-native-get-random-values";

export class LargeSecureStore implements SupportedStorage {
  private async _encrypt(key: string, value: string) {
    const encryptionKey = crypto.getRandomValues(new Uint8Array(256 / 8));

    const cipher = new aesjs.ModeOfOperation.ctr(
      encryptionKey,
      new aesjs.Counter(1),
    );
    const encryptedBytes = cipher.encrypt(aesjs.utils.utf8.toBytes(value));
    storage.set("secure-" + key, aesjs.utils.hex.fromBytes(encryptionKey));

    return aesjs.utils.hex.fromBytes(encryptedBytes);
  }

  private async _decrypt(key: string, value: string) {
    const encryptionKeyHex = storage.getString("secure-" + key);
    if (!encryptionKeyHex) {
      return encryptionKeyHex ?? null;
    }

    const cipher = new aesjs.ModeOfOperation.ctr(
      aesjs.utils.hex.toBytes(encryptionKeyHex),
      new aesjs.Counter(1),
    );
    const decryptedBytes = cipher.decrypt(aesjs.utils.hex.toBytes(value));

    return aesjs.utils.utf8.fromBytes(decryptedBytes);
  }

  async getItem(key: string) {
    const encrypted = storage.getString(key);
    if (!encrypted) {
      return encrypted ?? null;
    }

    return await this._decrypt(key, encrypted);
  }

  async removeItem(key: string) {
    storage.delete(key);
    storage.delete("secure-" + key);
  }

  async setItem(key: string, value: string) {
    const encrypted = await this._encrypt(key, value);
    storage.set(key, encrypted);
  }
}
