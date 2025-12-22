// screens/appointment.tsx
import { useRouter } from "expo-router";
import { ChevronLeft, Calendar, Clock } from "lucide-react-native";
import React, { useState, useCallback, memo } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View, ScrollView } from "react-native";
import DateTimePicker from '@react-native-community/datetimepicker';
import { SafeAreaView } from "react-native-safe-area-context";
import { appointmentAPI } from "../../utils/api";
import { isAuthenticated } from "../../utils/twilioAuth";

const AppointmentScreen = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    age: "",
    phone: "",
    email: "",
    date: new Date(),
    time: new Date(),
    reason: "",
    notes: "",
  });

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const formatDateForBackend = useCallback((date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }, []);

  const formatTimeForBackend = useCallback((time: Date) => {
    const hours = String(time.getHours()).padStart(2, '0');
    const minutes = String(time.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  }, []);

  const validateForm = useCallback(() => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.time) newErrors.time = "Time is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = useCallback(async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const isAuth = await isAuthenticated();
      const formattedData = {
        ...formData,
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        date: formatDateForBackend(formData.date),
        time: formatTimeForBackend(formData.time),
        age: formData.age ? parseInt(formData.age, 10) : undefined,
      };

      console.log("Submitting appointment data:", formattedData);

      const { data, error } = isAuth
        ? await appointmentAPI.createAppointment(formattedData)
        : await appointmentAPI.createPublicAppointment(formattedData);

      if (data) {
        Alert.alert(
          "Success",
          isAuth
            ? "Appointment booked successfully!"
            : "Appointment request submitted successfully! Our team will contact you shortly.",
          [{ text: "OK", onPress: () => {
            try {
              router.back();
            } catch (error) {
              console.error("Navigation error:", error);
              Alert.alert(
                "Navigation Error",
                "Unable to go back. Please try again."
              );
            }
          }}]
        );
      } else {
        Alert.alert("Error", error || "Failed to book appointment");
      }
    } catch (err) {
      console.error("Error submitting appointment:", err);
      Alert.alert("Error", "An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  }, [formData, formatDateForBackend, formatTimeForBackend, router, validateForm]);

  const onChangeDate = useCallback((event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setFormData({ ...formData, date: selectedDate });
    }
  }, [formData]);

  const onChangeTime = useCallback((event: any, selectedTime?: Date) => {
    setShowTimePicker(false);
    if (selectedTime) {
      setFormData({ ...formData, time: selectedTime });
    }
  }, [formData]);

  const formatDateDisplay = useCallback((date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }, []);

  const formatTimeDisplay = useCallback((time: Date) => {
    return time.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  }, []);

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
            <Text className="text-2xl font-bold text-gray-900">Book Appointment</Text>
            <Text className="text-gray-500">Schedule your visit with us</Text>
          </View>
        </View>

        <View className="px-5 mt-2">
          {/* Personal Information */}
          <View className="bg-white rounded-3xl p-5 mb-5 shadow-lg">
            <Text className="text-xl font-bold text-gray-900 mb-4">Personal Information</Text>
            
            <View className="mb-4">
              <Text className="text-gray-700 font-medium mb-2">Full Name *</Text>
              <TextInput
                className="border border-gray-300 rounded-2xl px-4 py-3 bg-gray-50"
                placeholder="Enter your full name"
                value={formData.name}
                onChangeText={(text) => setFormData({ ...formData, name: text })}
              />
              {errors.name ? <Text className="text-red-500 text-sm mt-1">{errors.name}</Text> : null}
            </View>

            <View className="flex-row mb-4">
              <View className="flex-1 mr-2">
                <Text className="text-gray-700 font-medium mb-2">Gender</Text>
                <TextInput
                  className="border border-gray-300 rounded-2xl px-4 py-3 bg-gray-50"
                  placeholder="Male/Female/Other"
                  value={formData.gender}
                  onChangeText={(text) => setFormData({ ...formData, gender: text })}
                />
              </View>
              <View className="flex-1 ml-2">
                <Text className="text-gray-700 font-medium mb-2">Age</Text>
                <TextInput
                  className="border border-gray-300 rounded-2xl px-4 py-3 bg-gray-50"
                  placeholder="Enter your age"
                  keyboardType="numeric"
                  value={formData.age}
                  onChangeText={(text) => setFormData({ ...formData, age: text })}
                />
              </View>
            </View>

            <View className="mb-4">
              <Text className="text-gray-700 font-medium mb-2">Phone Number *</Text>
              <TextInput
                className="border border-gray-300 rounded-2xl px-4 py-3 bg-gray-50"
                placeholder="Enter your phone number"
                keyboardType="phone-pad"
                value={formData.phone}
                onChangeText={(text) => setFormData({ ...formData, phone: text })}
              />
              {errors.phone ? <Text className="text-red-500 text-sm mt-1">{errors.phone}</Text> : null}
            </View>

            <View>
              <Text className="text-gray-700 font-medium mb-2">Email Address *</Text>
              <TextInput
                className="border border-gray-300 rounded-2xl px-4 py-3 bg-gray-50"
                placeholder="Enter your email address"
                keyboardType="email-address"
                autoCapitalize="none"
                value={formData.email}
                onChangeText={(text) => setFormData({ ...formData, email: text })}
              />
              {errors.email ? <Text className="text-red-500 text-sm mt-1">{errors.email}</Text> : null}
            </View>
          </View>

          {/* Appointment Details */}
          <View className="bg-white rounded-3xl p-5 mb-5 shadow-lg">
            <Text className="text-xl font-bold text-gray-900 mb-4">Appointment Details</Text>
            
            <View className="mb-4">
              <Text className="text-gray-700 font-medium mb-2">Select Date *</Text>
              <TouchableOpacity
                onPress={() => setShowDatePicker(true)}
                className="border border-gray-300 rounded-2xl px-4 py-3 bg-gray-50 flex-row items-center"
              >
                <Calendar size={20} color="#0d493d" className="mr-2" />
                <Text className="text-gray-700 ml-2">{formatDateDisplay(formData.date)}</Text>
              </TouchableOpacity>
              {errors.date ? <Text className="text-red-500 text-sm mt-1">{errors.date}</Text> : null}
              
              {showDatePicker && (
                <DateTimePicker
                  value={formData.date}
                  mode="date"
                  display="default"
                  onChange={onChangeDate}
                  minimumDate={new Date()}
                />
              )}
            </View>

            <View className="mb-4">
              <Text className="text-gray-700 font-medium mb-2">Select Time *</Text>
              <TouchableOpacity
                onPress={() => setShowTimePicker(true)}
                className="border border-gray-300 rounded-2xl px-4 py-3 bg-gray-50 flex-row items-center"
              >
                <Clock size={20} color="#0d493d" className="mr-2" />
                <Text className="text-gray-700 ml-2">{formatTimeDisplay(formData.time)}</Text>
              </TouchableOpacity>
              {errors.time ? <Text className="text-red-500 text-sm mt-1">{errors.time}</Text> : null}
              
              {showTimePicker && (
                <DateTimePicker
                  value={formData.time}
                  mode="time"
                  display="default"
                  onChange={onChangeTime}
                />
              )}
            </View>

            <View className="mb-4">
              <Text className="text-gray-700 font-medium mb-2">Reason for Visit</Text>
              <TextInput
                className="border border-gray-300 rounded-2xl px-4 py-3 bg-gray-50"
                placeholder="Briefly describe your concern"
                value={formData.reason}
                onChangeText={(text) => setFormData({ ...formData, reason: text })}
              />
            </View>

            <View>
              <Text className="text-gray-700 font-medium mb-2">Additional Notes</Text>
              <TextInput
                className="border border-gray-300 rounded-2xl px-4 py-3 bg-gray-50 h-24"
                placeholder="Any additional information you'd like to share"
                multiline
                textAlignVertical="top"
                value={formData.notes}
                onChangeText={(text) => setFormData({ ...formData, notes: text })}
              />
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleSubmit}
            disabled={isLoading}
            className={`py-4 rounded-2xl shadow-lg mb-6 ${isLoading ? "bg-gray-400" : "bg-teal-600"}`}
          >
            <Text className="text-white text-center font-bold text-lg">
              {isLoading ? "Booking..." : "Book Appointment"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default memo(AppointmentScreen);