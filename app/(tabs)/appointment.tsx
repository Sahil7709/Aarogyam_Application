import { useRouter } from "expo-router";
import {
    Calendar,
    ChevronRight,
    Clock,
    Plus,
    Stethoscope
} from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Appointments() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("upcoming");

  // Mock data for appointments
  const upcomingAppointments = [
    { 
      id: 1, 
      doctor: "Dr. Priya Sharma", 
      specialty: "Cardiologist",
      date: "Nov 18, 2025",
      time: "10:30 AM",
      status: "Confirmed"
    },
    { 
      id: 2, 
      doctor: "Dr. Rajesh Kumar", 
      specialty: "General Physician",
      date: "Nov 20, 2025",
      time: "2:00 PM",
      status: "Confirmed"
    }
  ];

  const pastAppointments = [
    { 
      id: 3, 
      doctor: "Dr. Meera Patel", 
      specialty: "Pediatrician",
      date: "Nov 10, 2025",
      time: "11:00 AM",
      status: "Completed"
    },
    { 
      id: 4, 
      doctor: "Dr. Arjun Singh", 
      specialty: "Orthopedic",
      date: "Nov 5, 2025",
      time: "3:30 PM",
      status: "Completed"
    }
  ];

  const cancelledAppointments = [
    { 
      id: 5, 
      doctor: "Dr. Nisha Patel", 
      specialty: "Dermatologist",
      date: "Nov 15, 2025",
      time: "4:00 PM",
      status: "Cancelled"
    }
  ];

  const currentAppointments = activeTab === "upcoming" 
    ? upcomingAppointments 
    : activeTab === "past" 
      ? pastAppointments 
      : cancelledAppointments;

  // Function to handle appointment press
  const handleAppointmentPress = (appointmentId: number) => {
    router.push(`/screens/appointment?appointmentId=${appointmentId}`);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">My Appointments</Text>
            <Text className="text-gray-500">Manage your healthcare visits</Text>
          </View>
          <TouchableOpacity 
            className="bg-teal-600 p-3 rounded-full"
            onPress={() => router.push("/screens/appointment")}
          >
            <Plus size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <View className="flex-row bg-white rounded-2xl p-1 mb-6 shadow-sm">
          <TouchableOpacity
            className={`flex-1 py-3 rounded-xl items-center ${
              activeTab === "upcoming" ? "bg-teal-600" : ""
            }`}
            onPress={() => setActiveTab("upcoming")}
          >
            <Text 
              className={`font-medium ${
                activeTab === "upcoming" ? "text-white" : "text-gray-700"
              }`}
            >
              Upcoming
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            className={`flex-1 py-3 rounded-xl items-center ${
              activeTab === "past" ? "bg-teal-600" : ""
            }`}
            onPress={() => setActiveTab("past")}
          >
            <Text 
              className={`font-medium ${
                activeTab === "past" ? "text-white" : "text-gray-700"
              }`}
            >
              Past
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            className={`flex-1 py-3 rounded-xl items-center ${
              activeTab === "cancelled" ? "bg-teal-600" : ""
            }`}
            onPress={() => setActiveTab("cancelled")}
          >
            <Text 
              className={`font-medium ${
                activeTab === "cancelled" ? "text-white" : "text-gray-700"
              }`}
            >
              Cancelled
            </Text>
          </TouchableOpacity>
        </View>

        {/* Appointments List */}
        <View className="mb-6">
          {currentAppointments.length > 0 ? (
            currentAppointments.map((appointment) => (
              <TouchableOpacity 
                key={appointment.id}
                className="bg-white rounded-2xl p-4 mb-3 flex-row items-center shadow-sm"
                onPress={() => handleAppointmentPress(appointment.id)}
              >
                <View className="w-12 h-12 bg-teal-100 rounded-full justify-center items-center mr-3">
                  <Stethoscope color="#0f766e" size={24} />
                </View>
                
                <View className="flex-1">
                  <Text className="font-semibold text-gray-900">{appointment.doctor}</Text>
                  <Text className="text-gray-500 text-sm">{appointment.specialty}</Text>
                  <View className="flex-row mt-1">
                    <Text className="text-gray-500 text-xs">📅 {appointment.date}</Text>
                    <Text className="text-gray-500 text-xs ml-3">⏰ {appointment.time}</Text>
                  </View>
                </View>
                
                <View className="items-end">
                  <View className={`px-2 py-1 rounded-full mb-1 ${
                    appointment.status === "Confirmed" ? "bg-green-100" :
                    appointment.status === "Completed" ? "bg-blue-100" :
                    "bg-red-100"
                  }`}>
                    <Text className={`text-xs font-medium ${
                      appointment.status === "Confirmed" ? "text-green-600" :
                      appointment.status === "Completed" ? "text-blue-600" :
                      "text-red-600"
                    }`}>
                      {appointment.status}
                    </Text>
                  </View>
                  <ChevronRight color="#9ca3af" size={20} />
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View className="bg-white rounded-2xl p-8 items-center">
              <Calendar size={40} color="#9ca3af" className="mb-4" />
              <Text className="text-lg font-bold text-gray-900 mb-2">No Appointments</Text>
              <Text className="text-gray-500 text-center mb-4">
                {activeTab === "upcoming" 
                  ? "You don't have any upcoming appointments." 
                  : activeTab === "past" 
                    ? "You don't have any past appointments." 
                    : "You don't have any cancelled appointments."}
              </Text>
              {activeTab === "upcoming" && (
                <TouchableOpacity 
                  className="bg-teal-600 py-3 px-6 rounded-xl"
                  onPress={() => router.push("/screens/appointment")}
                >
                  <Text className="text-white font-semibold">Book Appointment</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>

        {/* Quick Actions */}
        {activeTab === "upcoming" && (
          <View className="flex-row justify-between mb-6">
            <QuickActionButton 
              icon={<Calendar size={20} color="#3b82f6" />} 
              title="Reschedule" 
              onPress={() => router.push("/screens/appointment")}
              color="bg-blue-50"
            />
            <QuickActionButton 
              icon={<Clock size={20} color="#8b5cf6" />} 
              title="Cancel" 
              onPress={() => router.push("/screens/appointment")}
              color="bg-purple-50"
            />
            <QuickActionButton 
              icon={<Stethoscope size={20} color="#10b981" />} 
              title="New" 
              onPress={() => router.push("/screens/appointment")}
              color="bg-green-50"
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------------------------------
        Reusable Components
---------------------------------------- */

const QuickActionButton = ({ icon, title, onPress, color }: { 
  icon: React.ReactNode; 
  title: string; 
  onPress: () => void;
  color: string;
}) => (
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