import {
    Inter_400Regular,
    Inter_700Bold,
} from "@expo-google-fonts/inter";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import "../global.css";

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {

const [loaded] = useFonts({
  Inter_400Regular,
  Inter_700Bold,
});

  useEffect(() => {
    if (loaded) {
      // Hide the splash screen after the font has loaded
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="screens/signin" />
        <Stack.Screen name="screens/signup" />
        <Stack.Screen name="screens/appointment" />
        <Stack.Screen name="screens/records" />
        <Stack.Screen name="screens/healthMetrics" />
        <Stack.Screen name="screens/team" />
        <Stack.Screen name="screens/healthPackages" />
        <Stack.Screen name="screens/labTests" />
        <Stack.Screen name="screens/medicines" />
        <Stack.Screen name="screens/helpCenter" />
        <Stack.Screen name="screens/contactUs" />
        <Stack.Screen name="screens/faq" />
        <Stack.Screen name="screens/emergency" />
        <Stack.Screen name="screens/settings" />
        <Stack.Screen name="screens/notifications" />
        <Stack.Screen name="screens/privacy" />
        <Stack.Screen name="screens/terms" />
        <Stack.Screen name="screens/blog" />
        <Stack.Screen name="screens/rateUs" />
        <Stack.Screen name="screens/share" />
        <Stack.Screen name="screens/profile" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}