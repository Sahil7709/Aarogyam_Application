import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useEffect, useRef, useState } from "react";
import {
    Animated,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useRouter } from "expo-router";
import {
    Calendar,
    CheckCircle,
    ChevronDown,
    Clock,
    Hospital,
    Mail,
    MessageSquare,
    Phone,
    Stethoscope,
    User,
    X
} from "lucide-react-native";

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

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  hospital: string;
  experience: string;
  rating: number;
  fee: number;
  image: null;
}

interface FormData {
  fullName: string;
  gender: string;
  age: string;
  phoneNumber: string;
  email: string;
  date: Date;
  time: string;
  message: string;
}

interface Errors {
  [key: string]: string;
}

export default function AppointmentForm() {
  const router = useRouter();

  // doctor list with more details
  const doctors: Doctor[] = [
    { 
      id: 1, 
      name: "Dr. Priya Sharma", 
      specialty: "Cardiologist",
      hospital: "Apollo Hospitals",
      experience: "15 years",
      rating: 4.8,
      fee: 800,
      image: null
    },
    { 
      id: 2, 
      name: "Dr. Rajesh Kumar", 
      specialty: "General Physician",
      hospital: "Fortis Hospital",
      experience: "12 years",
      rating: 4.7,
      fee: 500,
      image: null
    },
    { 
      id: 3, 
      name: "Dr. Aamna Khan", 
      specialty: "Dermatologist",
      hospital: "Max Healthcare",
      experience: "10 years",
      rating: 4.9,
      fee: 700,
      image: null
    },
    { 
      id: 4, 
      name: "Dr. Vivek Singh", 
      specialty: "Neurologist",
      hospital: "AIIMS",
      experience: "18 years",
      rating: 4.6,
      fee: 1200,
      image: null
    },
    { 
      id: 5, 
      name: "Dr. Nisha Patel", 
      specialty: "Pediatrics",
      hospital: "Medanta",
      experience: "8 years",
      rating: 4.9,
      fee: 600,
      image: null
    },
  ];

  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [showDoctorDropdown, setShowDoctorDropdown] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    gender: "",
    age: "",
    phoneNumber: "",
    email: "",
    date: new Date(),
    time: "",
    message: "",
  });

  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);

  // modal states
  const [confirmVisible, setConfirmVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  // confirmation modal animation
  useEffect(() => {
    if (confirmVisible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 6,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0.8,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [confirmVisible]);

  const handleChange = (field: keyof FormData, value: string | Date) => {
    setFormData((p) => ({ ...p, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validate = () => {
    const newErrors: Errors = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!selectedDoctor) newErrors.doctor = "Please select a doctor";
    if (!formData.gender) newErrors.gender = "Please select gender";
    if (!formData.age) newErrors.age = "Age is required";
    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = "Phone is required";
    else if (!/^\d{10}$/.test(formData.phoneNumber)) newErrors.phoneNumber = "Invalid phone number";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email";
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.time) newErrors.time = "Time is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    // open confirmation modal
    setConfirmVisible(true);
    setIsSubmitted(true);

    console.log("APPOINTMENT DATA:", {
      ...formData,
      doctor: selectedDoctor,
    });
  };

  const formatTimeDisplay = (t: string) => (t ? t : "Select Time");

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          {/* Header */}
          <View className="bg-teal-600 px-5 py-6 relative">
            <TouchableOpacity
              onPress={() => router.back()}
              className="absolute top-6 right-5 active:opacity-70"
            >
              <X size={26} color="white" />
            </TouchableOpacity>

            <Text className="text-2xl font-bold text-white mb-1">
              Book Appointment
            </Text>
            <Text className="text-teal-100">
              Schedule your visit with our specialists
            </Text>
          </View>

          {/* Doctor Selection */}
          {selectedDoctor ? (
            <View className="bg-white mx-5 rounded-2xl p-4 mt-5 shadow-sm">
              <View className="flex-row items-center">
                <View className="w-14 h-14 bg-teal-100 rounded-full items-center justify-center mr-3">
                  <Stethoscope size={24} color="#0f766e" />
                </View>
                <View className="flex-1">
                  <Text className="font-bold text-gray-900">{selectedDoctor.name}</Text>
                  <Text className="text-gray-600">{selectedDoctor.specialty}</Text>
                  <View className="flex-row items-center mt-1">
                    <Hospital size={14} color="#9ca3af" />
                    <Text className="text-gray-500 text-sm ml-1">{selectedDoctor.hospital}</Text>
                  </View>
                </View>
                <TouchableOpacity 
                  onPress={() => setSelectedDoctor(null)}
                  className="bg-gray-100 px-3 py-1 rounded-full"
                >
                  <Text className="text-gray-700 text-sm">Change</Text>
                </TouchableOpacity>
              </View>
              <View className="flex-row justify-between mt-3 pt-3 border-t border-gray-100">
                <View>
                  <Text className="text-gray-500 text-sm">Consultation Fee</Text>
                  <Text className="font-bold text-gray-900">₹{selectedDoctor.fee}</Text>
                </View>
                <View>
                  <Text className="text-gray-500 text-sm">Experience</Text>
                  <Text className="font-bold text-gray-900">{selectedDoctor.experience}</Text>
                </View>
                <View>
                  <Text className="text-gray-500 text-sm">Rating</Text>
                  <Text className="font-bold text-gray-900">{selectedDoctor.rating}/5</Text>
                </View>
              </View>
            </View>
          ) : (
            <View className="mx-5 mt-5">
              <Text className="text-gray-700 mb-2 font-medium">Select Doctor</Text>
              <TouchableOpacity
                onPress={() => setShowDoctorDropdown(true)}
                className="flex-row justify-between items-center bg-white rounded-xl px-4 py-4 shadow-sm"
              >
                <Text className="text-gray-500">
                  Choose a doctor
                </Text>
                <ChevronDown size={20} color="#6b7280" />
              </TouchableOpacity>
              {errors.doctor && (
                <Text className="text-red-500 text-xs mt-1">{errors.doctor}</Text>
              )}
            </View>
          )}

          {/* FORM */}
          <View className="px-5 mt-5">
            <Text className="text-xl font-bold text-gray-900 mb-4">Patient Details</Text>
            
            <View className="space-y-4">
              {/* Full Name */}
              <InputField
                label="Full Name"
                icon={<User size={20} color="#9ca3af" />}
                value={formData.fullName}
                onChange={(value) => handleChange("fullName", value)}
                placeholder="Enter full name"
                error={errors.fullName}
              />

              {/* Gender */}
              <View>
                <Text className="text-gray-700 mb-2 font-medium">Gender</Text>
                <View className="flex-row justify-between">
                  {["Male", "Female", "Other"].map((g) => (
                    <TouchableOpacity
                      key={g}
                      onPress={() => handleChange("gender", g.toLowerCase())}
                      className={`flex-1 mx-1 py-3 rounded-xl border ${
                        formData.gender === g.toLowerCase()
                          ? "bg-teal-600 border-teal-600"
                          : "border-gray-300 bg-white"
                      }`}
                    >
                      <Text
                        className={`text-center font-medium ${
                          formData.gender === g.toLowerCase()
                            ? "text-white"
                            : "text-gray-700"
                        }`}
                      >
                        {g}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
                {errors.gender && (
                  <Text className="text-red-500 text-xs mt-1">{errors.gender}</Text>
                )}
              </View>

              {/* Age */}
              <InputField
                label="Age"
                icon={<User size={20} color="#9ca3af" />}
                value={formData.age}
                onChange={(value) => handleChange("age", value)}
                placeholder="Enter age"
                keyboardType="numeric"
                error={errors.age}
              />

              {/* Phone */}
              <InputField
                label="Phone Number"
                icon={<Phone size={20} color="#9ca3af" />}
                value={formData.phoneNumber}
                onChange={(value) => handleChange("phoneNumber", value)}
                placeholder="Enter 10-digit phone number"
                keyboardType="phone-pad"
                error={errors.phoneNumber}
              />

              {/* Email */}
              <InputField
                label="Email"
                icon={<Mail size={20} color="#9ca3af" />}
                value={formData.email}
                onChange={(value) => handleChange("email", value)}
                placeholder="Enter email"
                keyboardType="email-address"
                error={errors.email}
              />

              {/* Date */}
              <View>
                <Text className="text-gray-700 mb-2 font-medium">Preferred Date</Text>
                <TouchableOpacity
                  onPress={() => setShowDate(true)}
                  className="flex-row items-center bg-white rounded-xl px-4 py-4 shadow-sm"
                >
                  <Calendar size={20} color="#9ca3af" />
                  <Text className="ml-3 text-gray-700 flex-1">
                    {formData.date.toLocaleDateString()}
                  </Text>
                  <ChevronDown size={20} color="#6b7280" />
                </TouchableOpacity>

                {showDate && (
                  <DateTimePicker
                    mode="date"
                    display={Platform.OS === "ios" ? "spinner" : "default"}
                    value={formData.date}
                    onChange={(event, selected) => {
                      if (Platform.OS !== "ios") setShowDate(false);
                      if (selected) {
                        handleChange("date", selected);
                      }
                    }}
                    minimumDate={new Date()}
                  />
                )}

                {errors.date && (
                  <Text className="text-red-500 text-xs mt-1">
                    {errors.date}
                  </Text>
                )}
              </View>

              {/* Time */}
              <View>
                <Text className="text-gray-700 mb-2 font-medium">Preferred Time</Text>
                <TouchableOpacity
                  onPress={() => setShowTime(true)}
                  className="flex-row items-center bg-white rounded-xl px-4 py-4 shadow-sm"
                >
                  <Clock size={20} color="#9ca3af" />
                  <Text className="ml-3 text-gray-700 flex-1">
                    {formatTimeDisplay(formData.time) || "Select time"}
                  </Text>
                  <ChevronDown size={20} color="#6b7280" />
                </TouchableOpacity>

                {showTime && (
                  <DateTimePicker
                    mode="time"
                    display={Platform.OS === "ios" ? "spinner" : "default"}
                    value={new Date()}
                    onChange={(event, selected) => {
                      if (Platform.OS !== "ios") setShowTime(false);
                      if (selected) {
                        const hours = selected.getHours().toString().padStart(2, "0");
                        const minutes = selected.getMinutes().toString().padStart(2, "0");
                        handleChange("time", `${hours}:${minutes}`);
                      }
                    }}
                  />
                )}

                {errors.time && (
                  <Text className="text-red-500 text-xs mt-1">{errors.time}</Text>
                )}
              </View>

              {/* Message */}
              <View>
                <Text className="text-gray-700 mb-2 font-medium">Additional Notes</Text>
                <View className="flex-row items-start bg-white rounded-xl px-4 py-3 shadow-sm">
                  <MessageSquare
                    size={20}
                    color="#9ca3af"
                    style={{ marginTop: 8 }}
                  />
                  <TextInput
                    multiline
                    value={formData.message}
                    onChangeText={(v) => handleChange("message", v)}
                    placeholder="Enter any additional notes or symptoms"
                    className="flex-1 ml-3 text-gray-700"
                    style={{ height: 100, textAlignVertical: "top" }}
                  />
                </View>
              </View>

              {/* Submit */}
              <TouchableOpacity
                onPress={handleSubmit}
                className="bg-teal-600 py-4 rounded-2xl mt-2 mb-10 active:scale-[0.98]"
              >
                <Text className="text-center text-white font-bold text-lg">
                  Confirm Appointment
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Doctor Selection Modal */}
      <Modal
        visible={showDoctorDropdown}
        transparent
        animationType="slide"
        onRequestClose={() => setShowDoctorDropdown(false)}
      >
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-white rounded-t-3xl p-5 max-h-[70%]">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-xl font-bold text-gray-900">Select Doctor</Text>
              <TouchableOpacity onPress={() => setShowDoctorDropdown(false)}>
                <X size={24} color="#6b7280" />
              </TouchableOpacity>
            </View>
            
            <ScrollView>
              {doctors.map((doc) => (
                <TouchableOpacity
                  key={doc.id}
                  onPress={() => {
                    setSelectedDoctor(doc);
                    setShowDoctorDropdown(false);
                  }}
                  className="flex-row items-center p-4 border-b border-gray-100"
                >
                  <View className="w-12 h-12 bg-teal-100 rounded-full items-center justify-center mr-3">
                    <Stethoscope size={20} color="#0f766e" />
                  </View>
                  <View className="flex-1">
                    <Text className="font-semibold text-gray-900">{doc.name}</Text>
                    <Text className="text-gray-600">{doc.specialty}</Text>
                    <View className="flex-row items-center mt-1">
                      <Hospital size={12} color="#9ca3af" />
                      <Text className="text-gray-500 text-sm ml-1">{doc.hospital}</Text>
                    </View>
                  </View>
                  <View className="items-end">
                    <Text className="font-bold text-gray-900">₹{doc.fee}</Text>
                    <Text className="text-gray-500 text-sm">{doc.rating} ★</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Confirmation Modal */}
      <Modal
        visible={confirmVisible}
        transparent
        animationType="none"
        onRequestClose={() => setConfirmVisible(false)}
      >
        <View className="flex-1 bg-black/40 justify-center items-center p-6">
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
              width: "100%",
              maxWidth: 520,
            }}
            className="bg-white rounded-2xl p-6"
          >
            <View className="items-center">
              <View className="w-20 h-20 rounded-full bg-green-100 justify-center items-center mb-4">
                <CheckCircle size={38} color="#059669" />
              </View>

              <Text className="text-2xl font-bold text-gray-900 mb-2">Appointment Confirmed</Text>
              <Text className="text-gray-600 mb-6 text-center">
                Your appointment has been scheduled successfully. You will receive a confirmation shortly.
              </Text>

              {/* summary */}
              <View className="w-full bg-gray-50 rounded-xl p-4 mb-6">
                <Text className="font-bold text-gray-900 text-lg mb-3">Appointment Details</Text>
                
                <View className="flex-row mb-2">
                  <Text className="text-gray-500 w-24">Doctor:</Text>
                  <Text className="text-gray-900 flex-1">
                    {selectedDoctor?.name} ({selectedDoctor?.specialty})
                  </Text>
                </View>
                
                <View className="flex-row mb-2">
                  <Text className="text-gray-500 w-24">Patient:</Text>
                  <Text className="text-gray-900 flex-1">
                    {formData.fullName}
                  </Text>
                </View>
                
                <View className="flex-row mb-2">
                  <Text className="text-gray-500 w-24">Date:</Text>
                  <Text className="text-gray-900 flex-1">
                    {formData.date.toLocaleDateString()}
                  </Text>
                </View>
                
                <View className="flex-row mb-2">
                  <Text className="text-gray-500 w-24">Time:</Text>
                  <Text className="text-gray-900 flex-1">
                    {formData.time}
                  </Text>
                </View>
                
                <View className="flex-row">
                  <Text className="text-gray-500 w-24">Fee:</Text>
                  <Text className="text-gray-900 flex-1 font-bold">
                    ₹{selectedDoctor?.fee}
                  </Text>
                </View>
              </View>

              {/* CLOSE BUTTON */}
              <TouchableOpacity
                onPress={() => {
                  setConfirmVisible(false);
                  setIsSubmitted(false);
                  router.push("/(tabs)/home");
                }}
                className="bg-teal-600 px-8 py-4 rounded-2xl w-full"
              >
                <Text className="text-white font-bold text-center">Done</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

/* -------------------------------
   Reusable Input Component
--------------------------------*/
const InputField = ({
  label,
  icon,
  value,
  onChange,
  placeholder,
  keyboardType,
  error,
}: {
  label: string;
  icon: React.ReactNode;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  keyboardType?: "default" | "numeric" | "email-address" | "phone-pad";
  error?: string;
}) => (
  <View>
    <Text className="text-gray-700 mb-2 font-medium">{label}</Text>

    <View className="flex-row items-center bg-white rounded-xl px-4 py-4 shadow-sm">
      {icon}
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        keyboardType={keyboardType}
        className="flex-1 ml-3 text-gray-700"
      />
    </View>

    {error && <Text className="text-red-500 text-xs mt-1">{error}</Text>}
  </View>
);