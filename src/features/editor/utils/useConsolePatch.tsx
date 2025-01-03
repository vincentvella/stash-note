import { IS_DOM } from "expo/dom";
import { useEffect } from "react";

declare global {
  interface Window {
    ReactNativeWebView: {
      postMessage: (message: string) => void;
    };
  }
}

const consoleLog = (type: string, ...log: unknown[]) => {
  var seen: unknown[] = [];
  window?.ReactNativeWebView?.postMessage(
    JSON.stringify(
      [{ type: "Console", data: { level: type } }, ...log],
      function (_key, val) {
        if (val != null && typeof val == "object") {
          if (seen.indexOf(val) >= 0) {
            return;
          }
          seen.push(val);
        }
        return val;
      },
    ),
  );
};

export function useConsolePatch() {
  useEffect(() => {
    if (!IS_DOM) {
      console = {
        ...console,
        log: (...log) => consoleLog("log", ...log),
        debug: (...log) => consoleLog("debug", ...log),
        info: (...log) => consoleLog("info", ...log),
        warn: (...log) => consoleLog("warn", ...log),
        error: (...log) => consoleLog("error", ...log),
      };
    }
  }, []);
}
