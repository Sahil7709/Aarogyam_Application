import React, { useState, useCallback, useEffect } from "react";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { updateUserProfile, completeProfileForAuthorizedUser } from "../../utils/twilioAuth";

const windowDimensions = Dimensions.get("window");
const screenWidth = windowDimensions.width;
const screenHeight = windowDimensions.height;

const CompleteProfile = () => {
  const router = useRouter();

  // FORM STATES
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Optional fields
  const [bloodGroup, setBloodGroup] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [allergies, setAllergies] = useState("");
  const [location, setLocation] = useState("");

  const [showOptionalFields, setShowOptionalFields] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Check if user has already completed profile
  useEffect(() => {
    const checkProfileCompletion = async () => {
      try {
        const profileCheck = await import('../../utils/twilioAuth').then(module => module.isUserProfileComplete());
        if (profileCheck.success && profileCheck.isComplete) {
          // If profile is already complete, redirect to home
          router.replace("/(tabs)/home");
        }
      } catch (error) {
        console.log('Error checking profile completion:', error);
      }
    };
    
    checkProfileCompletion();
  }, [router]);

  /** -----------------------------
   * HANDLE COMPLETE PROFILE
   ------------------------------ */
  const handleCompleteProfile = useCallback(async () => {
    if (!name || !email || !password || !confirmPassword) {
      return Alert.alert("Error", "Please fill in all required fields");
    }

    if (password !== confirmPassword)
      return Alert.alert("Error", "Passwords do not match");

    if (password.length < 6)
      return Alert.alert("Error", "Password must be at least 6 characters");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email))
      return Alert.alert("Error", "Invalid email format");

    if (!phoneNumber)
      return Alert.alert("Error", "Phone number is required");

    setLoading(true);

    try {
      // Use registration API to complete profile for admin-authorized users
      const result = await completeProfileForAuthorizedUser(
        name,
        email,
        password,
        phoneNumber,
        bloodGroup || undefined,
        height || undefined,
        weight || undefined,
        allergies || undefined,
        location || undefined
      );

      if (result.success) {
        Alert.alert("Success", "Profile completed successfully!", [
          { text: "Continue", onPress: () => router.replace("/(tabs)/home") },
        ]);
      } else {
        Alert.alert("Profile Completion Failed", result.error || "Try again");
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [
    name,
    email,
    phoneNumber,
    password,
    confirmPassword,
    bloodGroup,
    height,
    weight,
    allergies,
    location,
    router,
  ]);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "white",
      }}
    >
      <StatusBar style="dark" />

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: screenWidth * 0.05,
          paddingTop: 20,
          paddingBottom: 30,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Text
          style={{
            fontSize: Math.max(24, screenWidth * 0.09),
            fontWeight: "bold",
            marginBottom: 10,
          }}
        >
          Complete Your Profile
        </Text>

        <Text
          style={{
            fontSize: Math.max(14, screenWidth * 0.04),
            color: "#6b7280",
            marginBottom: 20,
          }}
        >
          Please fill in your details to complete your profile
        </Text>

        {/* ---------------- NAME ---------------- */}
        <InputField label="Full Name *" value={name} onChange={setName} />

        {/* ---------------- EMAIL ---------------- */}
        <InputField
          label="Email *"
          value={email}
          onChange={setEmail}
          keyboardType="email-address"
        />

        {/* ---------------- PHONE ---------------- */}
        <InputField
          label="Phone Number *"
          value={phoneNumber}
          onChange={setPhoneNumber}
          keyboardType="phone-pad"
        />

        {/* ---------------- LOCATION ---------------- */}
        <InputField
          label="Location"
          value={location}
          onChange={setLocation}
          placeholder="City / State"
        />

        {/* ---------------- PASSWORD ---------------- */}
        <PasswordField
          label="Password *"
          value={password}
          onChange={setPassword}
          showPassword={showPassword}
          toggleShow={() => setShowPassword((prev) => !prev)}
        />

        {/* ---------------- CONFIRM PASSWORD ---------------- */}
        <PasswordField
          label="Confirm Password *"
          value={confirmPassword}
          onChange={setConfirmPassword}
          showPassword={showPassword}
          toggleShow={() => setShowPassword((prev) => !prev)}
        />

        {/* ---------------- OPTIONAL FIELDS ---------------- */}
        <TouchableOpacity
          onPress={() => setShowOptionalFields((prev) => !prev)}
          style={{ marginBottom: 20 }}
        >
          <Text
            style={{
              color: "#3b82f6",
              fontWeight: "600",
              fontSize: Math.max(16, screenWidth * 0.045),
            }}
          >
            {showOptionalFields
              ? "Hide Optional Health Information"
              : "+ Add More Health Information"}
          </Text>
        </TouchableOpacity>

        {showOptionalFields && (
          <>
            <InputField
              label="Blood Group"
              value={bloodGroup}
              onChange={setBloodGroup}
              placeholder="e.g., O+, AB-"
            />
            <InputField
              label="Height"
              value={height}
              onChange={setHeight}
              placeholder="e.g., 178 cm"
            />
            <InputField
              label="Weight"
              value={weight}
              onChange={setWeight}
              placeholder="e.g., 70 kg"
            />
            <InputField
              label="Allergies"
              value={allergies}
              onChange={setAllergies}
              placeholder="List allergies (optional)"
            />
          </>
        )}

        {/* ---------------- COMPLETE PROFILE BUTTON ---------------- */}
        <TouchableOpacity
          style={buttonPrimary}
          onPress={handleCompleteProfile}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={buttonPrimaryText}>Complete Profile</Text>
          )}
        </TouchableOpacity>

        {/* ---------------- SKIP FOR NOW BUTTON ---------------- */}
        <TouchableOpacity
          style={buttonOutline}
          onPress={() => router.replace("/(tabs)/home")}
        >
          <Text style={buttonOutlineText}>Skip for now</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

/* -------------------------------------------------------------------------- */
/* REUSABLE COMPONENTS                                                        */
/* -------------------------------------------------------------------------- */

const labelStyle = {
  fontSize: Math.max(16, screenWidth * 0.045),
  fontWeight: "bold" as "bold",
  marginBottom: 8,
};

const InputField = ({ label, value, onChange, placeholder, keyboardType }: any) => (
  <View style={{ marginBottom: 20 }}>
    <Text style={labelStyle}>{label}</Text>
    <TextInput
      placeholder={placeholder || ""}
      value={value}
      onChangeText={onChange}
      keyboardType={keyboardType}
      style={{
        borderBottomWidth: 1,
        borderBottomColor: "#d1d5db",
        paddingBottom: 10,
        fontSize: Math.max(16, screenWidth * 0.045),
      }}
    />
  </View>
);

const PasswordField = ({ label, value, onChange, showPassword, toggleShow }: any) => (
  <View style={{ marginBottom: 20 }}>
    <Text style={labelStyle}>{label}</Text>

    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        borderBottomWidth: 1,
        borderBottomColor: "#d1d5db",
        paddingBottom: 10,
      }}
    >
      <TextInput
        placeholder={label}
        secureTextEntry={!showPassword}
        value={value}
        onChangeText={onChange}
        style={{ flex: 1, fontSize: Math.max(16, screenWidth * 0.045) }}
      />
    </View>
  </View>
);

const buttonPrimary = {
  backgroundColor: "#0d493d",
  paddingVertical: 16,
  borderRadius: 12,
  alignItems: "center" as "center",
  marginBottom: 15,
};

const buttonPrimaryText = {
  color: "white",
  fontSize: Math.max(16, screenWidth * 0.045),
  fontWeight: "bold" as "bold",
};

const buttonOutline = {
  borderWidth: 1,
  borderColor: "#0d493d",
  paddingVertical: 16,
  borderRadius: 12,
  alignItems: "center" as "center",
  marginTop: 10,
};

const buttonOutlineText = {
  color: "#0d493d",
  fontSize: Math.max(16, screenWidth * 0.045),
  fontWeight: "bold" as "bold",
};

export default CompleteProfile;