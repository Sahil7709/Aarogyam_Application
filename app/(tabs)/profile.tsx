import { LinearGradient } from "expo-linear-gradient";
import {
    Activity,
    Bell,
    Calendar,
    ChevronRight,
    Droplets,
    Edit3,
    FileText,
    Heart,
    MapPin,
    Phone,
    Scale,
    User
} from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function Profile() {
  const router = useRouter();
  
  // User health data
  const healthMetrics = [
    { title: "Blood Group", value: "O+", icon: Droplets, color: "bg-red-100", iconColor: "#ef4444" },
    { title: "Height", value: "5'10\"", icon: Scale, color: "bg-green-100", iconColor: "#22c55e" },
    { title: "Weight", value: "70 kg", icon: Scale, color: "bg-green-100", iconColor: "#22c55e" },
    { title: "Allergies", value: "None", icon: Activity, color: "bg-blue-100", iconColor: "#3b82f6" },
  ];

  // Health conditions
  const healthConditions = [
    { condition: "Hypertension", status: "Stable", date: "Diagnosed: Jan 2023" },
    { condition: "Diabetes Type 2", status: "Managed", date: "Diagnosed: Mar 2022" },
  ];

  // Recent activity
  const recentActivity = [
    { id: 1, title: "Appointment with Dr. Priya Sharma", time: "2 days ago", type: "appointment" },
    { id: 2, title: "Uploaded new medical record", time: "1 week ago", type: "record" },
    { id: 3, title: "Updated medication list", time: "2 weeks ago", type: "medication" },
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1">
        {/* Header Section */}
        <LinearGradient
          colors={["#0bb6b0", "#0aa59f", "#089e97"]}
          className="px-5 py-8 rounded-b-3xl"
        >
          <View className="flex-row items-center justify-between mb-6">
            <Text className="text-white text-2xl font-bold">My Profile</Text>
            <TouchableOpacity className="bg-white/20 p-2 rounded-full">
              <Edit3 size={20} color="white" />
            </TouchableOpacity>
          </View>

          <View className="items-center">
            {/* Avatar */}
            <View className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-4">
              <User size={40} color="white" />
            </View>

            {/* User Info */}
            <Text className="text-white text-2xl font-bold">John Doe</Text>
            <Text className="text-white/80 mb-2">john.doe@email.com</Text>
            
            <View className="flex-row items-center mt-2">
              <Phone size={16} color="white" />
              <Text className="text-white/80 ml-2 mr-4">+91 9876543210</Text>
              <MapPin size={16} color="white" />
              <Text className="text-white/80 ml-2">New Delhi, India</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Health Overview */}
        <View className="px-5 mt-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-gray-900">Health Overview</Text>
            <TouchableOpacity>
              <Text className="text-blue-500 font-medium">View All</Text>
            </TouchableOpacity>
          </View>
          
          <View className="bg-white rounded-2xl p-4 shadow-sm mb-6">
            <View className="flex-row flex-wrap justify-between">
              {healthMetrics.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <View key={index} className="w-[48%] mb-3">
                    <View className="flex-row items-center mb-2">
                      <View className={`${metric.color} w-8 h-8 rounded-full items-center justify-center mr-2`}>
                        <Icon size={16} color={metric.iconColor} />
                      </View>
                      <Text className="text-gray-500 text-sm">{metric.title}</Text>
                    </View>
                    <Text className="text-lg font-bold text-gray-900">{metric.value}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        </View>

        {/* Health Conditions */}
        <View className="px-5 mb-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">Health Conditions</Text>
          <View className="bg-white rounded-2xl shadow-sm">
            {healthConditions.map((condition, index) => (
              <View 
                key={index} 
                className={`p-4 ${index !== healthConditions.length - 1 ? "border-b border-gray-100" : ""}`}
              >
                <View className="flex-row justify-between">
                  <Text className="font-semibold text-gray-900">{condition.condition}</Text>
                  <View className="bg-green-100 px-2 py-1 rounded-full">
                    <Text className="text-green-600 text-xs font-medium">{condition.status}</Text>
                  </View>
                </View>
                <Text className="text-gray-500 text-sm mt-1">{condition.date}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Activity */}
        <View className="px-5 mb-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">Recent Activity</Text>
          <View className="bg-white rounded-2xl shadow-sm">
            {recentActivity.map((activity, index) => (
              <TouchableOpacity 
                key={index} 
                className={`p-4 flex-row items-center ${index !== recentActivity.length - 1 ? "border-b border-gray-100" : ""}`}
              >
                <View className="bg-blue-100 w-10 h-10 rounded-full items-center justify-center mr-3">
                  {activity.type === "appointment" && <Calendar size={20} color="#3b82f6" />}
                  {activity.type === "record" && <FileText size={20} color="#3b82f6" />}
                  {activity.type === "medication" && <Heart size={20} color="#3b82f6" />}
                </View>
                <View className="flex-1">
                  <Text className="font-medium text-gray-900">{activity.title}</Text>
                  <Text className="text-gray-500 text-sm">{activity.time}</Text>
                </View>
                <ChevronRight size={20} color="#9ca3af" />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Menu List */}
        <View className="px-5 mb-6">
          <View className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <MenuItem
              icon={<FileText size={22} color="#2f9e44" />}
              title="Medical Records"
              subtitle="View your medical history"
              onPress={() => router.push("/screens/records")}
            />
            
            <MenuItem
              icon={<Bell size={22} color="#ae3ec9" />}
              title="Notifications"
              subtitle="Manage your alerts"
              onPress={() => router.push("/(tabs)/more")}
            />
            
            <MenuItem
              icon={<Heart size={22} color="#fa5252" />}
              title="Health Goals"
              subtitle="Set and track your goals"
              onPress={() => router.push("/screens/healthMetrics")}
            />
            
            <MenuItem
              icon={<User size={22} color="#4c6ef5" />}
              title="Edit Profile"
              subtitle="Update your information"
              onPress={() => {}}
            />
          </View>

          {/* Logout */}
          <TouchableOpacity className="mt-4 bg-red-500 py-4 rounded-2xl">
            <Text className="text-center text-white font-semibold text-base">
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* --- Reusable Menu Item Component --- */
const MenuItem = ({ icon, title, subtitle, onPress }: { icon: React.ReactNode; title: string; subtitle: string; onPress?: () => void }) => {
  return (
    <TouchableOpacity className="flex-row items-center p-4" onPress={onPress}>
      <View className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center mr-3">
        {icon}
      </View>
      <View className="flex-1">
        <Text className="text-base font-medium text-gray-900">{title}</Text>
        <Text className="text-gray-500 text-sm">{subtitle}</Text>
      </View>
      <ChevronRight size={20} color="#adb5bd" />
    </TouchableOpacity>
  );
};