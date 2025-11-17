import { useRouter } from "expo-router";
import { ChevronRight, X } from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Switch, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Settings() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [location, setLocation] = useState(true);
  const [biometrics, setBiometrics] = useState(false);

  const settingsSections = [
    {
      title: "Account",
      items: [
        { id: 1, title: "Personal Information", screen: "PersonalInfo" },
        { id: 2, title: "Security", screen: "Security" },
        { id: 3, title: "Payment Methods", screen: "PaymentMethods" },
        { id: 4, title: "Emergency Contacts", screen: "EmergencyContacts" }
      ]
    },
    {
      title: "Preferences",
      items: [
        { id: 5, title: "Language", screen: "Language", value: "English" },
        { id: 6, title: "Region", screen: "Region", value: "India" }
      ]
    },
    {
      title: "Privacy",
      items: [
        { id: 7, title: "Privacy Policy", screen: "PrivacyPolicy" },
        { id: 8, title: "Terms of Service", screen: "Terms" },
        { id: 9, title: "Data Usage", screen: "DataUsage" }
      ]
    }
  ];

  const toggleSections = [
    {
      id: 1,
      title: "Push Notifications",
      value: notifications,
      onToggle: setNotifications
    },
    {
      id: 2,
      title: "Dark Mode",
      value: darkMode,
      onToggle: setDarkMode
    },
    {
      id: 3,
      title: "Location Services",
      value: location,
      onToggle: setLocation
    },
    {
      id: 4,
      title: "Biometric Authentication",
      value: biometrics,
      onToggle: setBiometrics
    }
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Settings</Text>
            <Text className="text-gray-500">Manage your app preferences</Text>
          </View>
          <TouchableOpacity 
            className="bg-white p-3 rounded-full shadow-sm"
            onPress={() => router.back()}
          >
            <X size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Toggle Settings */}
        <View className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
          {toggleSections.map((section) => (
            <View 
              key={section.id} 
              className={`flex-row justify-between items-center py-3 ${
                section.id !== toggleSections.length ? "border-b border-gray-100" : ""
              }`}
            >
              <Text className="text-gray-900 font-medium">{section.title}</Text>
              <Switch
                trackColor={{ false: "#d1d5db", true: "#0d9488" }}
                thumbColor={section.value ? "#ffffff" : "#f3f4f6"}
                ios_backgroundColor="#d1d5db"
                onValueChange={section.onToggle}
                value={section.value}
              />
            </View>
          ))}
        </View>

        {/* Settings Sections */}
        {settingsSections.map((section, sectionIndex) => (
          <View key={sectionIndex} className="mb-6">
            <Text className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              {section.title}
            </Text>
            
            <View className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {section.items.map((item, itemIndex) => (
                <TouchableOpacity
                  key={item.id}
                  className={`flex-row justify-between items-center p-4 ${
                    itemIndex !== section.items.length - 1 ? "border-b border-gray-100" : ""
                  }`}
                  onPress={() => console.log(`Navigate to ${item.screen}`)}
                >
                  <Text className="text-gray-900 font-medium">{item.title}</Text>
                  <View className="flex-row items-center">
                    {item.value && (
                      <Text className="text-gray-500 mr-2">{item.value}</Text>
                    )}
                    <ChevronRight size={20} color="#9ca3af" />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Danger Zone */}
        <View className="mb-6">
          <Text className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Danger Zone
          </Text>
          
          <View className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <TouchableOpacity className="p-4 border-b border-gray-100">
              <Text className="text-red-500 font-medium">Clear Cache</Text>
            </TouchableOpacity>
            <TouchableOpacity className="p-4 border-b border-gray-100">
              <Text className="text-red-500 font-medium">Reset Tutorial</Text>
            </TouchableOpacity>
            <TouchableOpacity className="p-4">
              <Text className="text-red-500 font-medium">Delete Account</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* App Version */}
        <View className="items-center mb-6">
          <Text className="text-gray-500">Version 1.0.0</Text>
          <Text className="text-gray-400 text-sm mt-1">© 2025 Aarogyam Healthcare</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}