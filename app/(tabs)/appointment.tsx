// app/(tabs)/Appointment.tsx
import { router } from "expo-router";
import {
  Calendar,
  Clock,
  Plus,
  Stethoscope,
  RefreshCw,
} from "lucide-react-native";
import React, { useState, useEffect } from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Alert,
  RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { appointmentAPI } from "../../utils/api";
import {
  isAuthenticated,
  initAuthToken,
  getAuthToken,
} from "../../utils/twilioAuth";

// Helper function to parse date and time correctly (handling timezone properly)
const parseAppointmentDateTime = (dateStr: string | Date, timeStr: string) => {
  console.log("Parsing date and time - Date:", dateStr, "Time:", timeStr);

  // Handle Date object (from backend)
  if (dateStr instanceof Date) {
    const year = dateStr.getFullYear();
    const month = dateStr.getMonth();
    const day = dateStr.getDate();
    // FIXED: Added defensive check for undefined timeStr
    const timeParts = (timeStr || "00:00").split(":").map(Number);
    const hours = timeParts[0] || 0;
    const minutes = timeParts[1] || 0;
    const parsedDate = new Date(year, month, day, hours, minutes);
    console.log(
      "Parsed from Date object - Year:",
      year,
      "Month:",
      month,
      "Day:",
      day,
      "Hours:",
      hours,
      "Minutes:",
      minutes,
      "Result:",
      parsedDate
    );
    return parsedDate;
  }

  // Handle ISO date format (from database) - FIXED: Properly handle timezone
  if (typeof dateStr === "string" && dateStr.includes("T")) {
    // Extract date part from ISO string (before the T)
    const datePart = dateStr.split("T")[0];
    // Create date in local timezone to avoid UTC conversion issues
    const [year, month, day] = datePart.split("-").map(Number);
    // FIXED: Added defensive check for undefined timeStr
    const timeParts = (timeStr || "00:00").split(":").map(Number);
    const hours = timeParts[0] || 0;
    const minutes = timeParts[1] || 0;
    const parsedDate = new Date(year, month - 1, day, hours, minutes);
    console.log(
      "Parsed from ISO - Year:",
      year,
      "Month:",
      month,
      "Day:",
      day,
      "Hours:",
      hours,
      "Minutes:",
      minutes,
      "Result:",
      parsedDate
    );
    return parsedDate;
  }

  // Handle YYYY-MM-DD format - FIXED: Properly handle timezone
  if (typeof dateStr === "string" && dateStr.match(/^\d{4}-\d{2}-\d{2}$/)) {
    const [year, month, day] = dateStr.split("-").map(Number);
    // FIXED: Added defensive check for undefined timeStr
    const timeParts = (timeStr || "00:00").split(":").map(Number);
    const hours = timeParts[0] || 0;
    const minutes = timeParts[1] || 0;
    const parsedDate = new Date(year, month - 1, day, hours, minutes);
    console.log(
      "Parsed from YYYY-MM-DD - Year:",
      year,
      "Month:",
      month,
      "Day:",
      day,
      "Hours:",
      hours,
      "Minutes:",
      minutes,
      "Result:",
      parsedDate
    );
    return parsedDate;
  }

  // Fallback - FIXED: Better error handling
  console.warn(
    "Failed to parse date/time properly. Date:",
    dateStr,
    "Time:",
    timeStr
  );
  // Create a date object from the string representation
  if (typeof dateStr === "string") {
    // Try to parse as date string
    const date = new Date(dateStr);
    if (!isNaN(date.getTime())) {
      // FIXED: Added defensive check for undefined timeStr
      const timeParts = (timeStr || "00:00").split(":").map(Number);
      const hours = timeParts[0] || 0;
      const minutes = timeParts[1] || 0;
      const parsedDate = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
        hours,
        minutes
      );
      return parsedDate;
    }
  }

  // Final fallback
  const now = new Date();
  // FIXED: Added defensive check for undefined timeStr
  const timeParts = (timeStr || "00:00").split(":").map(Number);
  const hours = timeParts[0] || 0;
  const minutes = timeParts[1] || 0;
  return new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    hours,
    minutes
  );
};

export default function Appointment() {
  const [activeTab, setActiveTab] = useState<"upcoming" | "past" | "cancelled">(
    "upcoming"
  );
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch appointments when component mounts
  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);

      // Ensure auth token is properly initialized
      await initAuthToken();

      // Get the current auth token for debugging
      const token = await getAuthToken();
      console.log("Current auth token:", token ? "Present" : "Missing");

      const authStatus = await isAuthenticated();
      console.log("User authenticated:", authStatus);

      if (!authStatus) {
        router.replace("/screens/signin");
        return;
      }

      const { data, error } = await appointmentAPI.getAppointments();
      console.log("API response - Data:", data, "Error:", error);

      if (data) {
        // Extract appointments array from the response object
        const appointmentsData = data.appointments || data;

        // Defensive check to ensure data is an array
        if (Array.isArray(appointmentsData)) {
          console.log("Appointments fetched:", appointmentsData.length);
          setAppointments(appointmentsData);
        } else {
          console.warn(
            "Appointments data is not an array:",
            typeof appointmentsData,
            appointmentsData
          );
          setAppointments([]);
          Alert.alert("Warning", "Received unexpected data format from server");
        }
      } else {
        Alert.alert("Error", "Failed to fetch appointments: " + error);
      }
    } catch (err) {
      console.error("Error fetching appointments:", err);
      Alert.alert(
        "Error",
        "An unexpected error occurred while fetching appointments"
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchAppointments();
  };

  // Filter appointments based on active tab - FIXED: Improved filtering logic with defensive checks
  const filterAppointments = () => {
    // Defensive check to ensure appointments is an array
    if (!Array.isArray(appointments)) {
      console.warn(
        "Appointments is not an array:",
        typeof appointments,
        appointments
      );
      return [];
    }

    const now = new Date();
    console.log(
      "Filtering appointments. Total appointments:",
      appointments.length,
      "Current time:",
      now
    );

    switch (activeTab) {
      case "upcoming":
        const upcoming = appointments.filter((appt) => {
          // Defensive check for appointment object
          if (!appt || typeof appt !== "object") {
            console.warn("Invalid appointment object:", appt);
            return false;
          }

          // Parse the date properly - FIXED: Added defensive check for undefined time
          const apptDate = parseAppointmentDateTime(appt.date, appt.time || "00:00");

          const result =
            (appt.status === "pending" || appt.status === "confirmed") &&
            apptDate >= now;
          console.log(
            "Upcoming filter - Appointment:",
            appt._id,
            "Date:",
            appt.date,
            "Time:",
            appt.time,
            "Parsed Date:",
            apptDate,
            "Status:",
            appt.status,
            "Result:",
            result
          );
          return result;
        });
        console.log("Upcoming appointments count:", upcoming.length);
        return upcoming;

      case "past":
        const past = appointments.filter((appt) => {
          // Parse the date properly - FIXED: Added defensive check for undefined time
          const apptDate = parseAppointmentDateTime(appt.date, appt.time || "00:00");

          // Show completed appointments or appointments with dates in the past
          const isCompleted = appt.status === "completed";
          const isPastDate =
            apptDate < now &&
            appt.status !== "cancelled" &&
            appt.status !== "completed";
          const result = isCompleted || isPastDate;

          console.log(
            "Past filter - Appointment:",
            appt._id,
            "Date:",
            appt.date,
            "Time:",
            appt.time,
            "Parsed Date:",
            apptDate,
            "Status:",
            appt.status,
            "Is Completed:",
            isCompleted,
            "Is Past Date:",
            isPastDate,
            "Result:",
            result
          );
          return result;
        });
        console.log("Past appointments count:", past.length);
        return past;

      case "cancelled":
        const cancelled = appointments.filter((appt) => {
          const result = appt.status === "cancelled";
          console.log(
            "Cancelled filter - Appointment:",
            appt._id,
            "Status:",
            appt.status,
            "Result:",
            result
          );
          return result;
        });
        console.log("Cancelled appointments count:", cancelled.length);
        return cancelled;
      default:
        return appointments;
    }
  };

  const currentAppointments = filterAppointments();
  console.log(
    "Current appointments for tab",
    activeTab,
    ":",
    Array.isArray(currentAppointments)
      ? currentAppointments.length
      : "Not an array"
  );

  const handleAppointmentPress = (id: string) => {
    try {
      router.push(`/screens/appointmentDetail?appointmentId=${id}`);
    } catch (error) {
      console.error("Navigation error:", error);
      Alert.alert(
        "Navigation Error",
        "Unable to navigate to appointment details. Please try again."
      );
    }
  };

  const formatDate = (dateString: string | Date) => {
    // Handle Date object
    if (dateString instanceof Date) {
      return dateString.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    }

    // Handle ISO date format - FIXED: Better handling
    if (typeof dateString === "string" && dateString.includes("T")) {
      const datePart = dateString.split("T")[0];
      // Defensive check for datePart before calling split
      if (!datePart) {
        return new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        });
      }
      const [year, month, day] = datePart.split("-").map(Number);
      const date = new Date(year, month - 1, day);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    }

    // Handle YYYY-MM-DD format - FIXED: Better handling
    if (
      typeof dateString === "string" &&
      dateString.match(/^\d{4}-\d{2}-\d{2}$/)
    ) {
      // Defensive check before calling split
      const [year, month, day] = dateString.split("-").map(Number);
      // Check if any of the values are NaN after mapping
      if (year !== year || month !== month || day !== day) { // Check for NaN
        return new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        });
      }
      const date = new Date(year, month - 1, day);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    }

    // Fallback - FIXED: Better error handling
    if (typeof dateString === "string") {
      const date = new Date(dateString);
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        });
      }
    }

    // Final fallback
    return new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (timeString: string) => {
    // FIXED: Added defensive check for undefined timeString
    if (!timeString) return "N/A";
    
    // Assuming timeString is in HH:MM format
    const [hours, minutes] = timeString.split(":");
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? "PM" : "AM";
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minutes} ${ampm}`;
  };

  const getStatusColor = (status: string) => {
    // Defensive check for undefined or null status
    if (!status) return "bg-gray-100";
    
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
    // Defensive check for undefined or null status
    if (!status) return "text-gray-700";
    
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

  return (
    <SafeAreaView className="flex-1 bg-gray-50" key={activeTab}>
      <ScrollView
        key={activeTab}
        showsVerticalScrollIndicator={false}
        className="flex-1"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#0d493d"]}
            tintColor="#0d493d"
          />
        }
      >
        {/* Header */}
        <View className="flex-row justify-between items-center px-5 pt-5 pb-4">
          <View>
            <Text className="text-3xl font-bold text-gray-900">
              My Appointments
            </Text>
            <Text className="text-gray-500 mt-1">
              Stay on top of your health visits
            </Text>
          </View>
          <View className="flex-row">
            <TouchableOpacity
              onPress={onRefresh}
              className="bg-gray-200 p-3 rounded-2xl shadow-lg mr-2 justify-center"
              disabled={loading || refreshing}
            >
              <RefreshCw size={20} color="#0d493d" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push("/screens/appointment")}
              className="bg-teal-600 p-3 rounded-2xl shadow-lg justify-center"
            >
              <Plus size={20} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs */}
        <View className="px-5 mb-6">
          <View className="flex-row bg-white rounded-2xl p-1.5 shadow-md">
            {["upcoming", "past", "cancelled"].map((tab) => (
              <TouchableOpacity
                key={tab}
                onPress={() => {
                  try {
                    setActiveTab(tab as any);
                  } catch (error) {
                    console.error("Tab switching error:", error);
                    Alert.alert(
                      "Error",
                      "Unable to switch tabs. Please try again."
                    );
                  }
                }}
                className={`flex-1 py-3.5 rounded-xl items-center transition-all ${
                  activeTab === tab ? "bg-teal-600 shadow-lg" : "bg-transparent"
                }`}
              >
                <Text
                  className={`font-semibold capitalize ${
                    activeTab === tab ? "text-white" : "text-gray-600"
                  }`}
                >
                  {tab === "upcoming"
                    ? "Upcoming"
                    : tab === "past"
                      ? "Past"
                      : "Cancelled"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Loading indicator */}
        {loading && (
          <View className="px-5">
            <Text className="text-center text-gray-500">
              Loading appointments...
            </Text>
          </View>
        )}

        {/* Appointments List */}
        <View className="px-5">
          {!loading && currentAppointments.length > 0 ? (
            currentAppointments.map((appt) => (
              <TouchableOpacity
                key={appt._id}
                onPress={() => handleAppointmentPress(appt._id)}
                className="bg-white rounded-3xl p-5 mb-4 shadow-lg border border-gray-100 flex-row items-center"
                activeOpacity={0.8}
              >
                <View className="w-14 h-14 bg-teal-100 rounded-2xl justify-center items-center">
                  <Stethoscope size={28} color="#0d9488" />
                </View>

                <View className="flex-1 ml-2">
                  <Text className="text-lg font-bold text-gray-900">
                    {appt.name}
                  </Text>
                  <View className="flex-row items-center mt-2">
                    <Calendar size={14} color="#94a3b8" />
                    <Text className="text-gray-500 text-sm ml-1">
                      {formatDate(appt.date)}
                    </Text>
                    <Clock size={14} color="#94a3b8" className="ml-4" />
                    <Text className="text-gray-500 text-sm ml-1">
                      {formatTime(appt.time || "00:00")}
                    </Text>
                  </View>
                </View>

                <View className="items-end">
                  <View
                    className={`px-3 py-1.5 rounded-full mb-2 ${getStatusColor(appt.status)}`}
                  >
                    <Text
                      className={`text-xs font-bold ${getStatusTextColor(appt.status)}`}
                    >
                      {appt.status ? appt.status.charAt(0).toUpperCase() + appt.status.slice(1) : 'Unknown'}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          ) : !loading ? (
            /* Empty State */
            <View className="bg-white rounded-3xl p-10 items-center shadow-lg">
              <View className="w-20 h-20 bg-gray-100 rounded-full items-center justify-center mb-5">
                <Calendar size={40} color="#94a3b8" />
              </View>
              <Text className="text-xl font-bold text-gray-800 mb-2">
                No {activeTab} appointments
              </Text>
              <Text className="text-gray-500 text-center px-8">
                {activeTab === "upcoming"
                  ? "You're all caught up! Book a new appointment when needed."
                  : activeTab === "past"
                    ? "No past visits recorded yet."
                    : "No cancelled appointments."}
              </Text>
              {activeTab === "upcoming" && (
                <TouchableOpacity
                  onPress={() => router.push("/screens/appointment")}
                  className="mt-6 bg-teal-600 py-4 px-8 rounded-2xl shadow-md"
                >
                  <Text className="text-white font-bold">
                    Book New Appointment
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          ) : null}
        </View>

        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}
