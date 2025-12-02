import { Tabs, useRouter } from "expo-router";
import {
  CalendarCheck,
  Home,
  MoreHorizontal,
  User,
  Users,
  Activity
} from "lucide-react-native";
import React, { useEffect } from "react";
import { isAuthenticated } from "../../utils/twilioAuth";

export default function TabsLayout() {
  const router = useRouter();

  useEffect(() => {
    // Check authentication status when tabs layout loads
    const checkAuth = async () => {
      const authenticated = await isAuthenticated();
      if (!authenticated) {
        router.replace("/screens/signin");
      }
    };

    checkAuth();
  }, []);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#0d493d",
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <Home color={color} size={22} />,
        }}
      />

      <Tabs.Screen
        name="Appointment"
        options={{
          title: "Appointments",
          tabBarIcon: ({ color }) => <CalendarCheck color={color} size={22} />,
        }}
      />

      <Tabs.Screen
        name="activity"
        options={{
          title: "Activity",
          tabBarIcon: ({ color }) => <Activity color={color} size={22} />,
        }}
      />

      <Tabs.Screen
        name="team"
        options={{
          title: "Our Team",
          tabBarIcon: ({ color }) => <Users color={color} size={22} />,
        }}
      />

      <Tabs.Screen
        name="more"
        options={{
          title: "more",
          tabBarIcon: ({ color }) => <MoreHorizontal color={color} size={22} />,
        }}
      />

      <Tabs.Screen
        name="Profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <User color={color} size={22} />,
        }}
      />
    </Tabs>
  );
}