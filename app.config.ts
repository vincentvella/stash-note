import type { ExpoConfig } from "@expo/config-types";
require("dotenv").config();

const getVariantInfo = () => {
  if (process.env.APP_VARIANT === "production") {
    return ["StashNote", "app.stashnote.prod"];
  }

  if (process.env.APP_VARIANT === "preview") {
    return ["StashNote (Preview)", "app.stashnote.preview"];
  }

  return ["StashNote (Development)", "app.stashnote.dev"];
};

const [appName, bundleId] = getVariantInfo();

const versionCode = Math.round(Date.now() / 10000);
const buildNumber = `${versionCode}`;

const config: ExpoConfig = {
  name: appName,
  slug: "stashnote",
  version: "1.0.0",
  jsEngine: "hermes",
  scheme: "stashnote",
  icon: "https://icon-builder.vellapps.com/icon?color=%230369a1&emoji=1f5d2",
  backgroundColor: "#0369a1",
  userInterfaceStyle: "automatic",
  newArchEnabled: true,
  web: {
    bundler: "metro",
    favicon:
      "https://icon-builder.vellapps.com/favicon?color=%230369a1&emoji=1f5d2",
  },
  splash: {
    image:
      "https://icon-builder.vellapps.com/splash?color=%230369a1&emoji=1f5d2",
    tabletImage: "./assets/splash.png",
    resizeMode: "cover",
    backgroundColor: "#0369a1",
  },
  ios: {
    bundleIdentifier: bundleId,
    supportsTablet: true,
    buildNumber,
    infoPlist: {
      LSMinimumSystemVersion: "12.0",
    },
    config: {
      usesNonExemptEncryption: false,
    },
    privacyManifests: {
      NSPrivacyAccessedAPITypes: [
        {
          NSPrivacyAccessedAPIType: "NSPrivacyAccessedAPICategoryUserDefaults",
          NSPrivacyAccessedAPITypeReasons: ["CA92.1"],
        },
      ],
    },
  },
  android: {
    package: bundleId,
    versionCode,
    adaptiveIcon: {
      foregroundImage:
        "https://icon-builder.vellapps.com/adaptive?color=%230369a1&emoji=1f5d2",
      backgroundColor: "#0369a1",
    },
  },
  plugins: [
    "expo-font",
    "expo-secure-store",
    "expo-router",
    [
      "expo-screen-orientation",
      {
        initialOrientation: "DEFAULT",
      },
    ],
    [
      "@react-native-google-signin/google-signin",
      {
        iosUrlScheme: process.env.EXPO_PUBLIC_GOOGLE_IOS_URL_SCHEME,
      },
    ],
    [
      "expo-image-picker",
      {
        photosPermission:
          "The app needs access to your photos to let you add images to notes.",
      },
    ],
  ],
  extra: {
    eas: {
      projectId: process.env.EXPO_PUBLIC_EXPO_PROJECT_ID,
    },
  },
  runtimeVersion: {
    policy: "appVersion",
  },
  updates: {
    url: process.env.EXPO_PUBLIC_EXPO_UPDATES_URL,
  },
};

module.exports = config;
