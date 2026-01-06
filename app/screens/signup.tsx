import React, { useState, useCallback, memo, useRef, useEffect } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  ScrollView,
  Dimensions,
} from "react-native";
import CountrySelect from "react-native-country-select";
import { FontAwesome } from "@expo/vector-icons";
import { signUpWithEmail } from "../../utils/twilioAuth";

const windowDimensions = Dimensions.get("window");
const screenWidth = windowDimensions.width;
const screenHeight = windowDimensions.height;

const Signup = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  /** -----------------------------
   * FORM STATES
   ------------------------------ */
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [country, setCountry] = useState<any>({
    name: "India",
    cca2: "IN",
    callingCode: ["91"],
    flag: "🇮🇳",
  });
  const [showCountryPicker, setShowCountryPicker] = useState(false);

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

  /** -----------------------------
   * FORMAT PHONE NUMBER
   ------------------------------ */
  const formatPhoneNumber = useCallback(
    (phone: string) => {
      let formatted = phone.replace(/[^\d]/g, "").trim();
      const code = country.callingCode?.[0] || "91";

      if (formatted.length === 10) {
        return `+${code}${formatted}`;
      }
      return `+${code}${formatted}`;
    },
    [country]
  );

  /** -----------------------------
   * CHECK USER EXISTS
   ------------------------------ */
  const checkUserExists = useCallback(async (email: string, phone: string) => {
    try {
      const url =
        `${process.env.EXPO_PUBLIC_API_BASE_URL || "http://10.0.2.2:5000"}` +
        `/api/auth/check-user`;

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, phone }),
      });

      const data = await response.json();

      if (response.ok) return { exists: data.exists, message: data.message };
      return { exists: false, error: data.message };
    } catch (error) {
      console.log("Network error checking user existence:", error);
      return { exists: false, error: "Network error" };
    }
  }, []);

  /** -----------------------------
   * HANDLE REGISTER
   ------------------------------ */
  const handleRegister = useCallback(async () => {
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

    const formattedPhone = formatPhoneNumber(phoneNumber);

    setLoading(true);

    try {
      const userCheck = await checkUserExists(email, formattedPhone);
      if (userCheck.exists) {
        setLoading(false);
        return Alert.alert("Registration Failed", userCheck.message);
      }

      if (userCheck.error) {
        setLoading(false);
        return Alert.alert("Error", userCheck.error);
      }

      const result = await signUpWithEmail(
        name,
        email,
        password,
        formattedPhone,
        bloodGroup || undefined,
        height || undefined,
        weight || undefined,
        allergies || undefined,
        location || undefined
      );

      if (result.success) {
        // After successful registration, navigate to home directly
        // The profile completion happens after login if needed
        Alert.alert("Success", "Account created successfully!", [
          { text: "Continue", onPress: () => router.replace("/(tabs)/home") },
        ]);
      } else {
        Alert.alert("Registration Failed", result.error || "Try again");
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
    password,
    confirmPassword,
    phoneNumber,
    bloodGroup,
    height,
    weight,
    allergies,
    location,
    formatPhoneNumber,
    checkUserExists,
    router,
  ]);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      }}
    >
      <StatusBar style="dark" />

      {/* COUNTRY SELECT MODAL */}
      <CountrySelect
        visible={showCountryPicker}
        onClose={() => setShowCountryPicker(false)}
        onCountryPress={(c) => {
          setCountry(c);
          setShowCountryPicker(false);
        }}
      />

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
          Create Account
        </Text>

        <Text
          style={{
            fontSize: Math.max(14, screenWidth * 0.04),
            color: "#6b7280",
            marginBottom: 20,
          }}
        >
          Join Aarogyam today for better healthcare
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

        {/* ---------------- PHONE + COUNTRY ---------------- */}
        <View style={{ marginBottom: 20 }}>
          <Text style={labelStyle}>Phone Number *</Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              borderBottomWidth: 1,
              borderBottomColor: "#d1d5db",
              paddingBottom: 10,
            }}
          >
            <TouchableOpacity onPress={() => setShowCountryPicker(true)}>
              <Text
                style={{
                  fontSize: Math.max(18, screenWidth * 0.05),
                  marginRight: 10,
                }}
              >
                {country.flag} +{country.callingCode?.[0]}
              </Text>
            </TouchableOpacity>

            <TextInput
              placeholder="Enter your phone number"
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={(t) => setPhoneNumber(t.replace(/[^\d]/g, ""))}
              style={{
                flex: 1,
                fontSize: Math.max(16, screenWidth * 0.045),
              }}
              maxLength={15}
            />
          </View>
        </View>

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

        {/* ---------------- REGISTER BUTTON ---------------- */}
        <TouchableOpacity
          style={buttonPrimary}
          onPress={handleRegister}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={buttonPrimaryText}>Create Account</Text>
          )}
        </TouchableOpacity>

        {/* ---------------- SIGN IN LINK ---------------- */}
        <TouchableOpacity
          style={buttonOutline}
          onPress={() => router.push("./signin")}
        >
          <Text style={buttonOutlineText}>Already have an account? Sign In</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

/* -------------------------------------------------------------------------- */
/* REUSABLE COMPONENTS                                                        */
/* -------------------------------------------------------------------------- */

const labelStyle = {
  fontSize: Math.max(16, screenWidth * 0.045),
  fontWeight: "500",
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

      <TouchableOpacity onPress={toggleShow}>
        <FontAwesome
          name={showPassword ? "eye-slash" : "eye"}
          size={Math.max(20, screenWidth * 0.06)}
          color="gray"
        />
      </TouchableOpacity>
    </View>
  </View>
);

const buttonPrimary = {
  backgroundColor: "#0d493d",
  paddingVertical: 16,
  borderRadius: 12,
  alignItems: "center",
  marginBottom: 15,
};

const buttonPrimaryText = {
  color: "white",
  fontSize: Math.max(16, screenWidth * 0.045),
  fontWeight: "600",
};

const buttonOutline = {
  borderWidth: 1,
  borderColor: "#0d493d",
  paddingVertical: 16,
  borderRadius: 12,
  alignItems: "center",
  marginTop: 10,
};

const buttonOutlineText = {
  color: "#0d493d",
  fontSize: Math.max(16, screenWidth * 0.045),
  fontWeight: "600",
};

export default memo(Signup);