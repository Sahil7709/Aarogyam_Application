import { useRouter } from "expo-router";
import {
  Activity,
  ChevronRight,
  Download,
  Droplets,
  Filter,
  Heart,
  Pill,
  Plus,
  Search,
  Stethoscope
} from "lucide-react-native";
import React, { useState } from "react";
import { RefreshControl, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MedicalRecords() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);

  // Mock data for medical records
  const medicalRecords = [
    {
      id: 1,
      title: "Cardiology Checkup",
      date: "Nov 10, 2025",
      doctor: "Dr. Priya Sharma",
      type: "Report",
      category: "Cardiology",
      icon: Heart,
      color: "bg-red-100",
      iconColor: "#ef4444"
    },
    {
      id: 2,
      title: "Blood Test Results",
      date: "Nov 5, 2025",
      doctor: "Dr. Rajesh Kumar",
      type: "Lab Report",
      category: "General",
      icon: Droplets,
      color: "bg-blue-100",
      iconColor: "#3b82f6"
    },
    {
      id: 3,
      title: "Prescription - Diabetes Management",
      date: "Oct 28, 2025",
      doctor: "Dr. Rajesh Kumar",
      type: "Prescription",
      category: "General",
      icon: Pill,
      color: "bg-green-100",
      iconColor: "#22c55e"
    },
    {
      id: 4,
      title: "Orthopedic Consultation",
      date: "Oct 20, 2025",
      doctor: "Dr. Arjun Singh",
      type: "Consultation Note",
      category: "Orthopedic",
      icon: Stethoscope,
      color: "bg-purple-100",
      iconColor: "#8b5cf6"
    },
    {
      id: 5,
      title: "Annual Health Checkup",
      date: "Oct 15, 2025",
      doctor: "Dr. Meera Patel",
      type: "Report",
      category: "General",
      icon: Activity,
      color: "bg-orange-100",
      iconColor: "#f59e0b"
    },
  ];

  // Health metrics data
  const healthMetrics = [
    { id: 1, title: "Heart Rate", value: "72", unit: "bpm", icon: Heart, color: "bg-red-100", iconColor: "#ef4444" },
    { id: 2, title: "Blood Pressure", value: "120/80", unit: "mmHg", icon: Activity, color: "bg-blue-100", iconColor: "#3b82f6" },
    { id: 3, title: "Blood Sugar", value: "95", unit: "mg/dL", icon: Droplets, color: "bg-purple-100", iconColor: "#8b5cf6" },
    { id: 4, title: "Weight", value: "70", unit: "kg", icon: Scale, color: "bg-green-100", iconColor: "#22c55e" },
  ];

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView 
        className="flex-1 px-4"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Medical Records</Text>
            <Text className="text-gray-500">Access your health history</Text>
          </View>
          <TouchableOpacity className="bg-white p-3 rounded-full shadow-sm">
            <Search size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Health Metrics Summary */}
        <View className="bg-white rounded-2xl p-5 mb-6 shadow-sm">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-gray-900">Health Metrics</Text>
            <TouchableOpacity>
              <Text className="text-blue-500 font-medium">View All</Text>
            </TouchableOpacity>
          </View>
          
          <View className="flex-row flex-wrap justify-between">
            {healthMetrics.map((metric) => {
              const Icon = metric.icon || Activity;
              return (
                <View key={metric.id} className="w-[48%] bg-gray-50 rounded-xl p-4 mb-3">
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

        {/* Quick Actions */}
        <View className="flex-row justify-between mb-6">
          <QuickActionButton 
            icon={<Plus size={20} color="#3b82f6" />} 
            title="Add Record" 
            onPress={() => router.push("/screens/healthMetrics")} 
            color="bg-blue-50"
          />
          <QuickActionButton 
            icon={<Filter size={20} color="#8b5cf6" />} 
            title="Filter" 
            onPress={() => {}} 
            color="bg-purple-50"
          />
          <QuickActionButton 
            icon={<Download size={20} color="#10b981" />} 
            title="Download" 
            onPress={() => {}} 
            color="bg-green-50"
          />
        </View>

        {/* Recent Records */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-gray-900">Recent Records</Text>
            <TouchableOpacity>
              <Text className="text-blue-500 font-medium">View All</Text>
            </TouchableOpacity>
          </View>

          {medicalRecords.map((record) => {
            const Icon = record.icon;
            return (
              <TouchableOpacity 
                key={record.id}
                className="bg-white rounded-2xl p-4 mb-3 flex-row items-center shadow-sm"
              >
                <View className={`${record.color} w-12 h-12 rounded-full items-center justify-center mr-3`}>
                  <Icon size={20} color={record.iconColor} />
                </View>
                
                <View className="flex-1">
                  <Text className="font-semibold text-gray-900">{record.title}</Text>
                  <Text className="text-gray-500 text-sm">{record.doctor}</Text>
                  <View className="flex-row mt-1">
                    <Text className="text-gray-500 text-xs">📅 {record.date}</Text>
                    <Text className="text-gray-500 text-xs ml-3">📄 {record.type}</Text>
                  </View>
                </View>
                
                <ChevronRight color="#9ca3af" size={20} />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Categories */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">Categories</Text>
          <View className="flex-row flex-wrap justify-between">
            <CategoryCard 
              title="All Records" 
              count="24" 
              color="bg-blue-500" 
              onPress={() => {}}
            />
            <CategoryCard 
              title="Lab Reports" 
              count="8" 
              color="bg-green-500" 
              onPress={() => {}}
            />
            <CategoryCard 
              title="Prescriptions" 
              count="12" 
              color="bg-purple-500" 
              onPress={() => {}}
            />
            <CategoryCard 
              title="Consultations" 
              count="4" 
              color="bg-orange-500" 
              onPress={() => {}}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------------------------------
        Reusable Components
---------------------------------------- */

const QuickActionButton = ({ icon, title, onPress, color }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.7}
    className="items-center w-[30%]"
  >
    <View className={`${color} w-14 h-14 rounded-2xl justify-center items-center mb-2`}>
      {icon}
    </View>
    <Text className="text-gray-700 text-xs text-center">{title}</Text>
  </TouchableOpacity>
);

const CategoryCard = ({ title, count, color, onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    className={`${color} w-[48%] rounded-2xl p-5 mb-3`}
  >
    <Text className="text-white text-lg font-bold">{title}</Text>
    <Text className="text-white/80 mt-1">{count} records</Text>
  </TouchableOpacity>
);

// Add this at the top of the file to fix the reference error
const Scale = () => null;