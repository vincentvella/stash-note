import type { MMKV } from "react-native-mmkv";

type MMKVLike = Omit<
  MMKV,
  | "nativeInstance"
  | "functionCache"
  | "id"
  | "onValueChangedListeners"
  | "getFunctionFromCache"
  | "onValuesChanged"
  | "addOnValueChangedListener"
>;

class Storage implements MMKVLike {
  clearAll(): void {
    localStorage.clear();
  }

  contains(key: string): boolean {
    return localStorage.getItem(key) !== null;
  }

  getAllKeys(): string[] {
    return Object.keys(localStorage);
  }

  delete(key: string): void {
    localStorage.removeItem(key);
  }

  getString(key: string): string | undefined {
    const value = localStorage.getItem(key);
    if (value === null) {
      return undefined;
    }
    return value;
  }

  setString(key: string, value: string): void {
    localStorage.setItem(key, value);
  }

  getBoolean(key: string): boolean | undefined {
    const value = localStorage.getItem(key);
    if (value === null) {
      return undefined;
    }
    return value === "true";
  }

  setBoolean(key: string, value: boolean): void {
    localStorage.setItem(key, value.toString());
  }

  getNumber(key: string): number | undefined {
    const value = localStorage.getItem(key);
    if (value === null) {
      return undefined;
    }
    return Number(value);
  }

  setNumber(key: string, value: number): void {
    localStorage.setItem(key, value.toString());
  }

  toString(): string {
    return JSON.stringify(localStorage);
  }

  toObject(): Record<string, any> {
    return JSON.parse(localStorage.toString());
  }

  getBuffer(key: string): ArrayBuffer | undefined {
    const value = localStorage.getItem(key);
    if (value === null) {
      return undefined;
    }
    return Buffer.from(value, "utf8");
  }

  recrypt(_key: string | undefined): void {
    return;
  }

  set(key: string, value: string | number | boolean | ArrayBuffer): void {
    localStorage.setItem(key, String(value));
  }

  toJSON(): object {
    return JSON.parse(localStorage.toString());
  }

  get isReadOnly(): boolean {
    return false;
  }

  trim(): void {
    return;
  }

  get size(): number {
    return localStorage.length;
  }
}

export const storage = new Storage();
