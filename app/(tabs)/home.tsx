import { useRouter } from "expo-router";
import {
  Activity,
  Bell,
  Calendar,
  ChevronRight,
  Droplets,
  FileText,
  Pill,
  Scale,
  Stethoscope,
  Video
} from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { heightPercentage, isTablet, widthPercentage } from "../utils/responsive";

// Dark green theme colors
const THEME = {
  primary: "#0d9488", // dark green
  primaryLight: "#14b8a6", // teal
  primaryDark: "#0f766e", // darker teal
  secondary: "#0ea5e9", // blue
  background: "#f0fdfa", // light teal background
  card: "#ffffff",
  text: "#1e293b",
  textSecondary: "#64748b",
  border: "#e2e8f0",
};

export default function Home() {
  const router = useRouter();
  const isTabletDevice = isTablet();
  const [activeTipIndex, setActiveTipIndex] = useState(0);

  // Health metrics data
  const healthMetrics = [
    { id: 1, title: "Weight", value: "70", unit: "kg", icon: Scale, color: "bg-green-100", iconColor: "#22c55e" },
    { id: 2, title: "Blood Group", value: "O+", unit: "", icon: Droplets, color: "bg-red-100", iconColor: "#ef4444" },
    { id: 3, title: "Height", value: "5'10\"", unit: "", icon: Scale, color: "bg-green-100", iconColor: "#22c55e" },
    { id: 4, title: "Allergies", value: "None", unit: "", icon: Activity, color: "bg-blue-100", iconColor: "#3b82f6" },
    { id: 5, title: "Heart Rate", value: "72", unit: "bpm", icon: Activity, color: "bg-red-100", iconColor: "#ef4444" },
    { id: 6, title: "Blood Pressure", value: "120/80", unit: "mmHg", icon: Droplets, color: "bg-blue-100", iconColor: "#3b82f6" },
    { id: 7, title: "Blood Sugar", value: "95", unit: "mg/dL", icon: Scale, color: "bg-purple-100", iconColor: "#8b5cf6" },

  ];

  // Upcoming appointments
  const appointments = [
    { id: 1, name: "Dr. Priya Sharma", specialty: "Cardiologist", date: "Nov 14, 2025", time: "10:30 AM" },
    { id: 2, name: "Dr. Rajesh Kumar", specialty: "General Physician", date: "Nov 16, 2025", time: "2:00 PM" },
    { id: 3, name: "Dr. Akash Gupta", specialty: "Pediatrician", date: "Nov 18, 2025", time: "10:30 AM" },
    { id: 4, name: "Dr. Neha Verma", specialty: "Dermatologist", date: "Nov 20, 2025", time: "1:00 PM" },
  ];

  // Health tips carousel
  const healthTips = [
    {
      title: "Stay Hydrated",
      content: "Drink at least 8 glasses of water daily to stay hydrated and maintain optimal health."
    },
    {
      title: "Regular Exercise",
      content: "Aim for at least 30 minutes of moderate exercise most days of the week for better cardiovascular health."
    },
    {
      title: "Balanced Diet",
      content: "Include a variety of fruits, vegetables, whole grains, and lean proteins in your daily meals."
    },
    {
      title: "Adequate Sleep",
      content: "Get 7-9 hours of quality sleep each night to support your immune system and overall well-being."
    }
  ];

  // Function to handle tip navigation
  const nextTip = () => {
    setActiveTipIndex((prev) => (prev + 1) % healthTips.length);
  };

  const prevTip = () => {
    setActiveTipIndex((prev) => (prev - 1 + healthTips.length) % healthTips.length);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView showsVerticalScrollIndicator={false} className="px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Hello, John!</Text>
            <Text className="text-gray-500">How are you feeling today?</Text>
          </View>
          <TouchableOpacity 
            className="bg-white border border-green-200 p-3 rounded-full shadow-sm"
            onPress={() => router.push("/(tabs)/more")}
          >
            <Bell size={24} color="#0f766e" />
          </TouchableOpacity>
        </View>

        {/* Health Summary Card */}
        <View className="bg-white border border-green-200 rounded-2xl p-5 mb-6 shadow-sm">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-gray-900">Health Summary</Text>
            <TouchableOpacity onPress={() => router.push("/screens/healthMetrics")}>
              <Text className="text-teal-600 font-medium">View All</Text>
            </TouchableOpacity>
          </View>
          
          {/* 2x2 Grid Layout for Health Metrics */}
          <View className="flex-row justify-between">
            <View className="w-[48%]">
              {healthMetrics.slice(0, 2).map((metric) => {
                const Icon = metric.icon;
                return (
                  <View 
                    key={metric.id} 
                    className="bg-gray-50 border border-green-200 rounded-xl p-4 mb-3"
                    style={{
                      minHeight: isTabletDevice ? heightPercentage(12) : heightPercentage(10),
                    }}
                  >
                    <View className={`${metric.color} w-10 h-10 rounded-full items-center justify-center mb-2`}>
                      <Icon size={20} color={metric.iconColor} />
                    </View>
                    <Text className="text-gray-500 text-sm">{metric.title}</Text>
                    <Text className="text-xl font-bold text-gray-900 mt-1">
                      {metric.value} <Text className="text-gray-500 text-sm font-normal">{metric.unit}</Text>
                    </Text>
                  </View>
                );
              })}
            </View>
            
            <View className="w-[48%]">
              {healthMetrics.slice(2, 4).map((metric) => {
                const Icon = metric.icon;
                return (
                  <View 
                    key={metric.id} 
                    className="bg-gray-50 border border-green-200 rounded-xl p-4 mb-3"
                    style={{
                      minHeight: isTabletDevice ? heightPercentage(12) : heightPercentage(10),
                    }}
                  >
                    <View className={`${metric.color} w-10 h-10 rounded-full items-center justify-center mb-2`}>
                      <Icon size={20} color={metric.iconColor} />
                    </View>
                    <Text className="text-gray-500 text-sm">{metric.title}</Text>
                    <Text className="text-xl font-bold text-gray-900 mt-1">
                      {metric.value} <Text className="text-gray-500 text-sm font-normal">{metric.unit}</Text>
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <Text className="text-lg font-bold text-gray-900 mb-4">Quick Actions</Text>
        <View className="flex-row  justify-between mb-6">
          <View className="w-[48%] ">
            <QuickActionButton 
              icon={<Calendar size={24} color="#0f766e" />} 
              title="Appointments" 
              onPress={() => router.push("/(tabs)/appointment")} 
              color="bg-teal-50"
              width={isTabletDevice ? widthPercentage(48) : widthPercentage(48)}
            />
            <QuickActionButton 
              icon={<FileText size={24} color="#0f766e" />} 
              title="Records" 
              onPress={() => router.push("/screens/records")} 
              color="bg-teal-50"
              width={isTabletDevice ? widthPercentage(48) : widthPercentage(48)}
            />
          </View>
          
          <View className="w-[48%]">
            <QuickActionButton 
              icon={<Video size={24} color="#0f766e" />} 
              title="Video Consult" 
              onPress={() => router.push("/(tabs)/appointment")} 
              color="bg-teal-50"
              width={isTabletDevice ? widthPercentage(48) : widthPercentage(48)}
            />
            <QuickActionButton 
              icon={<Pill size={24} color="#0f766e" />} 
              title="Medicines" 
              onPress={() => router.push("/screens/medicines")} 
              color="bg-teal-50"
              width={isTabletDevice ? widthPercentage(48) : widthPercentage(48)}
            />
          </View>
        </View>

        {/* Upcoming Appointments */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-gray-900">Upcoming Appointments</Text>
            <TouchableOpacity onPress={() => router.push("/(tabs)/appointment")}>
              <Text className="text-teal-600 font-medium">View All</Text>
            </TouchableOpacity>
          </View>

          {appointments.map((appointment) => (
            <TouchableOpacity 
              key={appointment.id}
              className="bg-white rounded-2xl p-4 mb-3 flex-row items-center shadow-sm"
              onPress={() => router.push(`/screens/appointment?appointmentId=${appointment.id}`)}
              style={{
                minHeight: isTabletDevice ? heightPercentage(12) : heightPercentage(10),
              }}
            >
              <View className="w-12 h-12 bg-teal-100 rounded-full justify-center items-center mr-3">
                <Stethoscope color="#0f766e" size={24} />
              </View>
              
              <View className="flex-1">
                <Text className="font-semibold text-gray-900">{appointment.name}</Text>
                <Text className="text-gray-500 text-sm">{appointment.specialty}</Text>
                <View className="flex-row mt-1">
                  <Text className="text-gray-500 text-xs">📅 {appointment.date}</Text>
                  <Text className="text-gray-500 text-xs ml-3">⏰ {appointment.time}</Text>
                </View>
              </View>
              
              <ChevronRight color="#9ca3af" size={20} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Health Tips Carousel - Enhanced Design */}
        <View className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-5 mb-6 shadow-lg">
          <View className="flex-row justify-between items-center mb-3">
            <View className="flex-row items-center">
              <View className="w-8 h-8 rounded-full bg-white/20 items-center justify-center mr-2">
                <Activity size={18} color="white" />
              </View>
              <Text className="text-gray-900 font-bold text-lg">Health Tips</Text>
            </View>
            <View className="flex-row">
              <TouchableOpacity 
                className="text-black border border-green-400 p-1 rounded-full mr-2"
                onPress={prevTip}
              >
                <Text className="text-gray-900 text-lg px-2">‹</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                className="text-black border border-green-400 p-1 rounded-full"
                onPress={nextTip}
              >
                <Text className="text-gray-900 text-lg px-2">›</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          <View className="mb-4">
            <Text className="text-gray-900 font-bold text-xl mb-2">
              {healthTips[activeTipIndex].title}
            </Text>
            <Text className="text-gray-900 text-base leading-6">
              {healthTips[activeTipIndex].content}
            </Text>
          </View>
          
          <View className="flex-row justify-between items-center">
            <View className="flex-row">
              {healthTips.map((_, index) => (
                <View 
                  key={index}
                  className={`w-3 h-3 rounded-full mx-1 ${
                    index === activeTipIndex ? "bg-white" : "bg-white/30"
                  }`}
                />
              ))}
            </View>
            
            <TouchableOpacity 
              className="bg-green-400 px-4 py-1 rounded-full text-white"
              onPress={nextTip}
            >
              <Text className="text-white text-sm">Next Tip</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------------------------------
        Reusable Components
---------------------------------------- */

interface QuickActionButtonProps {
  icon: React.ReactNode;
  title: string;
  onPress: () => void;
  color: string;
  width: number;
}

const QuickActionButton: React.FC<QuickActionButtonProps> = ({ icon, title, onPress, color, width }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.7}
    className="items-center mb-3"
    style={{ width }}
  >
    <View className={`${color} rounded-2xl justify-center items-center mb-2`}
      style={{
        width: width * 0.6,
        height: width * 0.6,
        minHeight: 80,
      }}
    >
      {icon}
    </View>
    <Text className="text-gray-700 text-xs text-center">{title}</Text>
  </TouchableOpacity>
);