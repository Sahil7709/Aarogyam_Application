// screens/appointmentDetail.tsx
import { router, useLocalSearchParams } from "expo-router";
import { ChevronLeft, Calendar, Clock, User, Phone, Mail, FileText, Edit3, XCircle } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { Alert, Text, TouchableOpacity, View, ScrollView, Modal, Pressable } from "react-native";
import DateTimePicker from '@react-native-community/datetimepicker';
import { SafeAreaView } from "react-native-safe-area-context";
import { appointmentAPI } from "../../utils/api";

export default function AppointmentDetailScreen() {
  const { appointmentId } = useLocalSearchParams();
  const [appointment, setAppointment] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [newDate, setNewDate] = useState(new Date());
  const [newTime, setNewTime] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (appointmentId) {
      fetchAppointment();
    }
  }, [appointmentId]);

  const fetchAppointment = async () => {
    try {
      setLoading(true);
      setError(null);
      
      if (!appointmentId) {
        setError("No appointment ID provided");
        Alert.alert("Error", "No appointment ID provided");
        try {
          router.back();
        } catch (navError) {
          console.error("Navigation error:", navError);
          // If navigation fails, we'll just stay on the screen
        }
        return;
      }
      
      const { data, error } = await appointmentAPI.getAppointmentById(appointmentId as string);
      
      if (data) {
        setAppointment(data);
        // Set initial values for rescheduling
        // Handle Date object from backend - FIXED: Better handling
        let year, month, day;
        if (data.date instanceof Date) {
          year = data.date.getFullYear();
          month = data.date.getMonth() + 1; // getMonth() is zero-indexed
          day = data.date.getDate();
        } else if (typeof data.date === 'string' && data.date.includes('T')) {
          // Handle ISO date format
          const datePart = data.date.split('T')[0];
          [year, month, day] = datePart.split('-').map(Number);
        } else if (typeof data.date === 'string' && data.date.match(/^\d{4}-\d{2}-\d{2}$/)) {
          // Handle YYYY-MM-DD format
          [year, month, day] = data.date.split('-').map(Number);
        } else {
          // Fallback for other string formats
          const date = new Date(data.date);
          if (!isNaN(date.getTime())) {
            year = date.getFullYear();
            month = date.getMonth() + 1;
            day = date.getDate();
          } else {
            // Final fallback
            const now = new Date();
            year = now.getFullYear();
            month = now.getMonth() + 1;
            day = now.getDate();
          }
        }
        // Handle time - FIXED: Added defensive check for undefined time
        let hours = 0;
        let minutes = 0;
        if (data.time && typeof data.time === 'string') {
          const timeParts = data.time.split(':').map(Number);
          hours = timeParts[0] || 0;
          minutes = timeParts[1] || 0;
        }
        setNewDate(new Date(year, month - 1, day));
        setNewTime(new Date(year, month - 1, day, hours, minutes));
      } else {
        const errorMessage = error || "Failed to fetch appointment details";
        setError(errorMessage);
        Alert.alert("Error", errorMessage);
        try {
          router.back();
        } catch (navError) {
          console.error("Navigation error:", navError);
          // If navigation fails, we'll just stay on the screen
        }
      }
    } catch (err) {
      console.error("Error fetching appointment:", err);
      const errorMessage = "An unexpected error occurred";
      setError(errorMessage);
      Alert.alert("Error", errorMessage);
      try {
        router.back();
      } catch (navError) {
        console.error("Navigation error:", navError);
        // If navigation fails, we'll just stay on the screen
      }
    } finally {
      setLoading(false);
    }
  };

  const formatDateForBackend = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const formatTimeForBackend = (time: Date) => {
    const hours = String(time.getHours()).padStart(2, '0');
    const minutes = String(time.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const formatDateDisplay = (dateString: string | Date) => {
    // Handle Date object
    if (dateString instanceof Date) {
      return dateString.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
    
    // Handle ISO date format - FIXED: Better handling
    if (typeof dateString === 'string' && dateString.includes('T')) {
      const datePart = dateString.split('T')[0];
      const [year, month, day] = datePart.split('-').map(Number);
      const date = new Date(year, month - 1, day);
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
    
    // Handle YYYY-MM-DD format - FIXED: Better handling
    if (typeof dateString === 'string' && dateString.match(/^\d{4}-\d{2}-\d{2}$/)) {
      const [year, month, day] = dateString.split('-').map(Number);
      const date = new Date(year, month - 1, day);
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
    
    // Fallback - FIXED: Better error handling
    if (typeof dateString === 'string') {
      const date = new Date(dateString);
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      }
    }
    
    // Final fallback
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTimeDisplay = (timeString: string) => {
    // Assuming timeString is in HH:MM format
    const [hours, minutes] = timeString.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-yellow-100";
      case "confirmed":
        return "bg-emerald-100";
      case "completed":
        return "bg-blue-100";
      case "cancelled":
        return "bg-red-100";
      default:
        return "bg-gray-100";
    }
  };

  const getStatusTextColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "text-yellow-700";
      case "confirmed":
        return "text-emerald-700";
      case "completed":
        return "text-blue-700";
      case "cancelled":
        return "text-red-700";
      default:
        return "text-gray-700";
    }
  };

  const onChangeDate = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setNewDate(selectedDate);
    }
  };

  const onChangeTime = (event: any, selectedTime?: Date) => {
    setShowTimePicker(false);
    if (selectedTime) {
      setNewTime(selectedTime);
    }
  };

  const handleReschedule = async () => {
    try {
      const formattedData = {
        date: formatDateForBackend(newDate),
        time: formatTimeForBackend(newTime),
        status: "pending" // Reset status to pending when rescheduling
      };

      const { data, error } = await appointmentAPI.updateAppointment(appointmentId as string, formattedData);
      
      if (data) {
        Alert.alert("Success", "Appointment rescheduled successfully!");
        setShowRescheduleModal(false);
        fetchAppointment(); // Refresh the appointment data
      } else {
        Alert.alert("Error", error || "Failed to reschedule appointment");
      }
    } catch (err) {
      console.error("Error rescheduling appointment:", err);
      Alert.alert("Error", "An unexpected error occurred");
    }
  };

  const handleCancelAppointment = async () => {
    Alert.alert(
      "Confirm Cancellation",
      "Are you sure you want to cancel this appointment?",
      [
        { text: "No", style: "cancel" },
        {
          text: "Yes",
          style: "destructive",
          onPress: async () => {
            try {
              const { data, error } = await appointmentAPI.cancelAppointment(appointmentId as string);
              
              if (data) {
                Alert.alert("Success", "Appointment cancelled successfully!");
                fetchAppointment(); // Refresh the appointment data
              } else {
                Alert.alert("Error", error || "Failed to cancel appointment");
              }
            } catch (err) {
              console.error("Error cancelling appointment:", err);
              Alert.alert("Error", "An unexpected error occurred");
            }
          }
        }
      ]
    );
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50 justify-center items-center">
        <Text className="text-gray-500">Loading appointment details...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50 justify-center items-center">
        <Text className="text-red-500 mb-4">Error: {error}</Text>
        <TouchableOpacity
          onPress={() => {
            try {
              router.back();
            } catch (error) {
              console.error("Navigation error:", error);
              Alert.alert(
                "Navigation Error",
                "Unable to go back. Please try again."
              );
            }
          }}
          className="bg-teal-600 py-3 px-6 rounded-2xl"
        >
          <Text className="text-white font-bold">Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (!appointment) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50 justify-center items-center">
        <Text className="text-gray-500">Appointment not found</Text>
        <TouchableOpacity
          onPress={() => {
            try {
              router.back();
            } catch (error) {
              console.error("Navigation error:", error);
              Alert.alert(
                "Navigation Error",
                "Unable to go back. Please try again."
              );
            }
          }}
          className="mt-4 bg-teal-600 py-3 px-6 rounded-2xl"
        >
          <Text className="text-white font-bold">Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Header */}
        <View className="flex-row items-center px-5 pt-5 pb-4">
          <TouchableOpacity
            onPress={() => {
              try {
                router.back();
              } catch (error) {
                console.error("Navigation error:", error);
                Alert.alert(
                  "Navigation Error",
                  "Unable to go back. Please try again."
                );
              }
            }}
            className="bg-white p-3 rounded-2xl shadow-lg mr-3"
          >
            <ChevronLeft size={24} color="#0d493d" />
          </TouchableOpacity>
          <View>
            <Text className="text-2xl font-bold text-gray-900">Appointment Details</Text>
            <Text className="text-gray-500">View and manage your appointment</Text>
          </View>
        </View>

        <View className="px-5 mt-2">
          {/* Appointment Card */}
          <View className="bg-white rounded-3xl p-5 mb-5 shadow-lg">
            <View className="flex-row justify-between items-start mb-4">
              <View>
                <Text className="text-2xl font-bold text-gray-900">{appointment.name}</Text>
                <Text className="text-gray-500 mt-1">{appointment.reason || 'General Consultation'}</Text>
              </View>
              <View className={`px-3 py-1.5 rounded-full ${getStatusColor(appointment.status)}`}>
                <Text className={`text-sm font-bold ${getStatusTextColor(appointment.status)}`}>
                  {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                </Text>
              </View>
            </View>

            <View className="border-t border-gray-100 pt-4">
              <View className="flex-row items-center mb-3">
                <Calendar size={20} color="#94a3b8" />
                <Text className="text-gray-700 ml-3">{formatDateDisplay(appointment.date)}</Text>
              </View>
              <View className="flex-row items-center mb-3">
                <Clock size={20} color="#94a3b8" />
                <Text className="text-gray-700 ml-3">{formatTimeDisplay(appointment.time)}</Text>
              </View>
              <View className="flex-row items-center mb-3">
                <User size={20} color="#94a3b8" />
                <Text className="text-gray-700 ml-3 capitalize">{appointment.gender || 'Not specified'}</Text>
                {appointment.age && (
                  <Text className="text-gray-700 ml-2">• {appointment.age} years</Text>
                )}
              </View>
              <View className="flex-row items-center mb-3">
                <Phone size={20} color="#94a3b8" />
                <Text className="text-gray-700 ml-3">{appointment.phone}</Text>
              </View>
              <View className="flex-row items-center">
                <Mail size={20} color="#94a3b8" />
                <Text className="text-gray-700 ml-3">{appointment.email}</Text>
              </View>
            </View>

            {appointment.notes && (
              <View className="border-t border-gray-100 pt-4 mt-4">
                <View className="flex-row items-center mb-2">
                  <FileText size={20} color="#94a3b8" />
                  <Text className="text-gray-700 font-medium ml-3">Notes</Text>
                </View>
                <Text className="text-gray-600 ml-7">{appointment.notes}</Text>
              </View>
            )}
          </View>

          {/* Action Buttons */}
          <View className="flex-row mb-6">
            {(appointment.status === "pending" || appointment.status === "confirmed") && (
              <>
                <TouchableOpacity
                  onPress={() => setShowRescheduleModal(true)}
                  className="flex-1 bg-white py-4 rounded-2xl shadow-lg mr-2 flex-row items-center justify-center"
                >
                  <Edit3 size={20} color="#0d493d" />
                  <Text className="text-teal-700 font-bold ml-2">Reschedule</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleCancelAppointment}
                  className="flex-1 bg-white py-4 rounded-2xl shadow-lg ml-2 flex-row items-center justify-center"
                >
                  <XCircle size={20} color="#ef4444" />
                  <Text className="text-red-500 font-bold ml-2">Cancel</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Reschedule Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showRescheduleModal}
        onRequestClose={() => setShowRescheduleModal(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white rounded-3xl p-6 w-11/12">
            <Text className="text-xl font-bold text-gray-900 mb-4">Reschedule Appointment</Text>
            
            <View className="mb-4">
              <Text className="text-gray-700 font-medium mb-2">New Date</Text>
              <TouchableOpacity
                onPress={() => setShowDatePicker(true)}
                className="border border-gray-300 rounded-2xl px-4 py-3 bg-gray-50"
              >
                <Text className="text-gray-700">{newDate.toDateString()}</Text>
              </TouchableOpacity>
              
              {showDatePicker && (
                <DateTimePicker
                  value={newDate}
                  mode="date"
                  display="default"
                  onChange={onChangeDate}
                  minimumDate={new Date()}
                />
              )}
            </View>

            <View className="mb-6">
              <Text className="text-gray-700 font-medium mb-2">New Time</Text>
              <TouchableOpacity
                onPress={() => setShowTimePicker(true)}
                className="border border-gray-300 rounded-2xl px-4 py-3 bg-gray-50"
              >
                <Text className="text-gray-700">{newTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</Text>
              </TouchableOpacity>
              
              {showTimePicker && (
                <DateTimePicker
                  value={newTime}
                  mode="time"
                  display="default"
                  onChange={onChangeTime}
                />
              )}
            </View>

            <View className="flex-row">
              <Pressable
                onPress={() => setShowRescheduleModal(false)}
                className="flex-1 bg-gray-200 py-3 rounded-2xl mr-2"
              >
                <Text className="text-gray-700 text-center font-bold">Cancel</Text>
              </Pressable>
              <Pressable
                onPress={handleReschedule}
                className="flex-1 bg-teal-600 py-3 rounded-2xl ml-2"
              >
                <Text className="text-white text-center font-bold">Confirm</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}