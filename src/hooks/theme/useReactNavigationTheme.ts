import { Theme } from "@react-navigation/native";
import colors from "tailwindcss/colors";
import { useMemo } from "react";
import { useTheme } from "./ThemeContext";

const navigationTheme = {
  light: {
    primary: colors.black,
    card: colors.white,
    text: colors.black,
    background: colors.neutral[100],
    border: colors.black,
    notification: colors.white,
  },
  dark: {
    primary: colors.white,
    card: colors.black,
    text: colors.white,
    background: colors.neutral[800],
    border: colors.black,
    notification: colors.black,
  },
} satisfies Record<"light" | "dark", Theme["colors"]>;

export function useReactNavigationTheme() {
  const { colorScheme } = useTheme();
  return useMemo<Theme>(() => {
    return {
      dark: colorScheme === "dark",
      colors: navigationTheme[colorScheme],
      fonts: {
        thin: { fontFamily: "SpaceMono-Regular", fontWeight: "100" },
        light: { fontFamily: "SpaceMono-Regular", fontWeight: "200" },
        regular: { fontFamily: "SpaceMono-Regular", fontWeight: "normal" },
        medium: { fontFamily: "SpaceMono-Regular", fontWeight: "500" },
        bold: { fontFamily: "SpaceMono-Bold", fontWeight: "bold" },
        semibold: { fontFamily: "SpaceMono-Bold", fontWeight: "600" },
        heavy: { fontFamily: "SpaceMono-Bold", fontWeight: "800" },
      },
    };
  }, [colorScheme]);
}
