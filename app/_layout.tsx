import { Stack, useRouter, useSegments } from "expo-router";
import "../global.css";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import { isAuthenticated, initAuthToken } from "../utils/twilioAuth";

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    // Initialize auth token and check authentication status
    const initializeApp = async () => {
      // Initialize the auth token in API utility
      await initAuthToken();
      
      // Check authentication status
      const authenticated = await isAuthenticated();
      const inSignin = segments[segments.length - 1] === "signin";
      const inSignup = segments[segments.length - 1] === "signup";
      const inTabsGroup = segments[0] === "(tabs)";

      // If user is authenticated and trying to access auth screens, redirect to home
      if (authenticated && (inSignin || inSignup)) {
        router.replace("/(tabs)/home");
      }
      // If user is not authenticated and trying to access protected screens, redirect to signin
      else if (!authenticated && inTabsGroup) {
        router.replace("/screens/signin");
      }
    };

    initializeApp();
  }, [segments]);

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false, // Hide headers globally
          animation: 'slide_from_right', // Smooth transitions
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="screens/signin" />
        <Stack.Screen name="screens/signup" />
        <Stack.Screen name="screens/reportDetail" />
        <Stack.Screen name="screens/appointment" />
        <Stack.Screen name="screens/appointmentDetail" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}