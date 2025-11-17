import { useRouter } from "expo-router";
import { Bell, Calendar, FileText, Heart, X } from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Switch, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Notifications() {
  const router = useRouter();
  const [notificationSettings, setNotificationSettings] = useState({
    appointmentReminders: true,
    medicalRecords: true,
    healthTips: true,
    promotions: false,
    messages: true
  });

  const notificationHistory = [
    {
      id: 1,
      title: "Appointment Reminder",
      message: "Your appointment with Dr. Priya Sharma is tomorrow at 10:30 AM",
      time: "2 hours ago",
      icon: <Calendar size={20} color="#0d9488" />,
      read: false
    },
    {
      id: 2,
      title: "New Lab Report",
      message: "Your blood test results are now available in Medical Records",
      time: "1 day ago",
      icon: <FileText size={20} color="#3b82f6" />,
      read: true
    },
    {
      id: 3,
      title: "Health Tip",
      message: "Did you know? Regular exercise can reduce your risk of heart disease by 30%",
      time: "2 days ago",
      icon: <Heart size={20} color="#ef4444" />,
      read: true
    },
    {
      id: 4,
      title: "Appointment Confirmed",
      message: "Your appointment with Dr. Rajesh Kumar has been confirmed",
      time: "3 days ago",
      icon: <Calendar size={20} color="#0d9488" />,
      read: true
    }
  ];

  const toggleSetting = (setting) => {
    setNotificationSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const markAsRead = (id) => {
    console.log(`Marking notification ${id} as read`);
  };

  const clearAll = () => {
    console.log("Clearing all notifications");
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Notifications</Text>
            <Text className="text-gray-500">Manage your notification preferences</Text>
          </View>
          <TouchableOpacity 
            className="bg-white p-3 rounded-full shadow-sm"
            onPress={() => router.back()}
          >
            <X size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Notification Settings */}
        <View className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
          <Text className="text-lg font-bold text-gray-900 mb-4">Notification Preferences</Text>
          
          <View className="flex-row justify-between items-center py-3 border-b border-gray-100">
            <View className="flex-row items-center">
              <Calendar size={20} color="#0d9488" className="mr-3" />
              <Text className="text-gray-900 font-medium">Appointment Reminders</Text>
            </View>
            <Switch
              trackColor={{ false: "#d1d5db", true: "#0d9488" }}
              thumbColor={notificationSettings.appointmentReminders ? "#ffffff" : "#f3f4f6"}
              ios_backgroundColor="#d1d5db"
              onValueChange={() => toggleSetting('appointmentReminders')}
              value={notificationSettings.appointmentReminders}
            />
          </View>
          
          <View className="flex-row justify-between items-center py-3 border-b border-gray-100">
            <View className="flex-row items-center">
              <FileText size={20} color="#3b82f6" className="mr-3" />
              <Text className="text-gray-900 font-medium">Medical Records Updates</Text>
            </View>
            <Switch
              trackColor={{ false: "#d1d5db", true: "#0d9488" }}
              thumbColor={notificationSettings.medicalRecords ? "#ffffff" : "#f3f4f6"}
              ios_backgroundColor="#d1d5db"
              onValueChange={() => toggleSetting('medicalRecords')}
              value={notificationSettings.medicalRecords}
            />
          </View>
          
          <View className="flex-row justify-between items-center py-3 border-b border-gray-100">
            <View className="flex-row items-center">
              <Heart size={20} color="#ef4444" className="mr-3" />
              <Text className="text-gray-900 font-medium">Health Tips</Text>
            </View>
            <Switch
              trackColor={{ false: "#d1d5db", true: "#0d9488" }}
              thumbColor={notificationSettings.healthTips ? "#ffffff" : "#f3f4f6"}
              ios_backgroundColor="#d1d5db"
              onValueChange={() => toggleSetting('healthTips')}
              value={notificationSettings.healthTips}
            />
          </View>
          
          <View className="flex-row justify-between items-center py-3 border-b border-gray-100">
            <View className="flex-row items-center">
              <Bell size={20} color="#f59e0b" className="mr-3" />
              <Text className="text-gray-900 font-medium">Promotional Offers</Text>
            </View>
            <Switch
              trackColor={{ false: "#d1d5db", true: "#0d9488" }}
              thumbColor={notificationSettings.promotions ? "#ffffff" : "#f3f4f6"}
              ios_backgroundColor="#d1d5db"
              onValueChange={() => toggleSetting('promotions')}
              value={notificationSettings.promotions}
            />
          </View>
          
          <View className="flex-row justify-between items-center py-3">
            <View className="flex-row items-center">
              <Bell size={20} color="#8b5cf6" className="mr-3" />
              <Text className="text-gray-900 font-medium">Messages</Text>
            </View>
            <Switch
              trackColor={{ false: "#d1d5db", true: "#0d9488" }}
              thumbColor={notificationSettings.messages ? "#ffffff" : "#f3f4f6"}
              ios_backgroundColor="#d1d5db"
              onValueChange={() => toggleSetting('messages')}
              value={notificationSettings.messages}
            />
          </View>
        </View>

        {/* Notification History */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-gray-900">Recent Notifications</Text>
            <TouchableOpacity onPress={clearAll}>
              <Text className="text-teal-500">Clear All</Text>
            </TouchableOpacity>
          </View>
          
          {notificationHistory.map((notification) => (
            <TouchableOpacity 
              key={notification.id}
              className={`bg-white rounded-2xl p-4 mb-3 shadow-sm ${
                notification.read ? "" : "border-l-4 border-teal-500"
              }`}
              onPress={() => markAsRead(notification.id)}
            >
              <View className="flex-row">
                <View className="bg-gray-100 w-12 h-12 rounded-full items-center justify-center mr-3">
                  {notification.icon}
                </View>
                <View className="flex-1">
                  <View className="flex-row justify-between">
                    <Text className={`font-bold ${notification.read ? "text-gray-900" : "text-gray-900"}`}>
                      {notification.title}
                    </Text>
                    <Text className="text-gray-500 text-sm">{notification.time}</Text>
                  </View>
                  <Text className="text-gray-600 mt-1">{notification.message}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Empty State */}
        {notificationHistory.length === 0 && (
          <View className="bg-white rounded-2xl p-8 items-center mb-6">
            <Bell size={40} color="#9ca3af" className="mb-4" />
            <Text className="text-lg font-bold text-gray-900 mb-2">No Notifications</Text>
            <Text className="text-gray-500 text-center">
              You're all caught up! Notifications will appear here when you receive them.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}