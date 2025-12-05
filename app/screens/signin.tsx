import React, { useState, useCallback, memo, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import CountrySelect from "react-native-country-select";

import {
  sendOtpToPhone,
  signInWithEmail,
  confirmOtp,
  checkPhoneNumberRegistration,
} from "../../utils/twilioAuth";

const RESEND_TIMEOUT = 30;

const Signin = () => {
  const router = useRouter();

  // EMAIL login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // COUNTRY + PHONE login
  const [country, setCountry] = useState<any>({
    name: "India",
    cca2: "IN",
    callingCode: ["91"],
    flag: "🇮🇳",
  });
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");

  // OTP states
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [otp, setOtp] = useState("");

  // Loading
  const [loading, setLoading] = useState(false);

  // Resend OTP Timer
  const [resendSeconds, setResendSeconds] = useState(0);
  const resendTimerRef = useRef<any>(null);

  /** Cleanup timer on unmount */
  useEffect(() => {
    return () => {
      if (resendTimerRef.current) clearInterval(resendTimerRef.current);
    };
  }, []);

  /** Start countdown */
  const startResendTimer = useCallback(() => {
    setResendSeconds(RESEND_TIMEOUT);

    if (resendTimerRef.current) clearInterval(resendTimerRef.current);

    resendTimerRef.current = setInterval(() => {
      setResendSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(resendTimerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  /** Format phone number */
  const formatPhoneNumber = useCallback(
    (phone: string) => {
      let p = phone.replace(/[^\d]/g, "").trim();
      const code = country.callingCode?.[0] || "91";

      // If 10 digits, assume local
      if (p.length === 10) return `+${code}${p}`;

      return `+${code}${p}`;
    },
    [country]
  );

  /** ---------------- EMAIL LOGIN ---------------- */
  const handleEmailLogin = useCallback(async () => {
    if (!email || !password) return Alert.alert("Missing fields", "Fill all fields");

    setLoading(true);
    try {
      const res = await signInWithEmail(email.trim(), password);
      if (res.success) router.replace("/(tabs)/home");
      else Alert.alert("Login Failed", res.error || "Invalid credentials");
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [email, password]);

  /** ---------------- SEND OTP ---------------- */
  const handleSendOtp = useCallback(async () => {
    if (!phoneNumber) return Alert.alert("Missing number", "Enter phone number");

    const formatted = formatPhoneNumber(phoneNumber);

    setLoading(true);
    try {
      const check = await checkPhoneNumberRegistration(formatted);
      if (!check.registered) {
        setLoading(false);
        return Alert.alert("Not Registered", "Please sign up first");
      }

      const result = await sendOtpToPhone(formatted);
      if (result.success) {
        setShowOtpInput(true);
        startResendTimer();
        Alert.alert("OTP Sent", "Check your phone");
      } else {
        Alert.alert("Error", result.error || "Failed to send OTP");
      }
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Unable to send OTP");
    } finally {
      setLoading(false);
    }
  }, [phoneNumber, formatPhoneNumber]);

  /** ---------------- RESEND OTP ---------------- */
  const handleResendOtp = useCallback(async () => {
    if (resendSeconds > 0) return;

    const formatted = formatPhoneNumber(phoneNumber);
    setLoading(true);

    try {
      const res = await sendOtpToPhone(formatted);
      if (res.success) {
        startResendTimer();
        Alert.alert("OTP Sent", "Check your phone again");
      } else Alert.alert("Error", res.error);
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Failed to resend OTP");
    } finally {
      setLoading(false);
    }
  }, [resendSeconds, phoneNumber, formatPhoneNumber]);

  /** ---------------- VERIFY OTP ---------------- */
  const handleVerifyOtp = useCallback(async () => {
    if (!otp) return Alert.alert("Missing OTP", "Enter 6 digit code");

    const formatted = formatPhoneNumber(phoneNumber);
    setLoading(true);

    try {
      const res = await confirmOtp(otp.trim(), formatted);
      if (res.success) router.replace("/(tabs)/home");
      else Alert.alert("Invalid OTP", res.error || "Try again");
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Verification failed");
    } finally {
      setLoading(false);
    }
  }, [otp, phoneNumber, formatPhoneNumber]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <StatusBar style="dark" />

      {/* ---------------- COUNTRY SELECT MODAL ---------------- */}
      <CountrySelect
        visible={showCountryPicker}
        onClose={() => setShowCountryPicker(false)}
        onCountryPress={(c) => {
          setCountry(c);
          setShowCountryPicker(false);
        }}
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* TOP IMAGE */}
        <View style={{ flex: 0.4 }}>
          <Image
            source={require("../../assets/images/teams.jpeg")}
            style={{ width: "100%", height: "100%" }}
            resizeMode="cover"
          />
        </View>

        {/* MAIN CONTENT */}
        <View style={{ flex: 0.6, paddingHorizontal: 24, marginTop: 8 }}>
          <Text style={{ fontSize: 32, fontWeight: "700", marginBottom: 12 }}>
            Get Control with Aarogyam
          </Text>

          {/* ---------------- OTP VIEW ---------------- */}
          {showOtpInput ? (
            <View>
              <Text style={{ fontSize: 20, fontWeight: "600", marginBottom: 12 }}>
                Enter OTP
              </Text>

              <TextInput
                placeholder="6-digit code"
                keyboardType="number-pad"
                maxLength={6}
                value={otp}
                onChangeText={(t) => setOtp(t.replace(/\D/g, ""))}
                style={{
                  borderBottomWidth: 1,
                  borderColor: "#ccc",
                  paddingBottom: 8,
                  fontSize: 20,
                  marginBottom: 20,
                }}
              />

              {/* VERIFY BUTTON */}
              <TouchableOpacity
                onPress={handleVerifyOtp}
                disabled={loading}
                style={{
                  backgroundColor: "#0d493d",
                  paddingVertical: 14,
                  borderRadius: 16,
                  alignItems: "center",
                }}
              >
                {loading ? <ActivityIndicator color="white" /> : (
                  <Text style={{ color: "white", fontSize: 18, fontWeight: "600" }}>
                    Verify OTP
                  </Text>
                )}
              </TouchableOpacity>

              {/* RESEND + BACK */}
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "center",
                  marginTop: 12,
                }}
              >
                <TouchableOpacity onPress={() => setShowOtpInput(false)}>
                  <Text style={{ color: "#0d493d", marginRight: 20 }}>Back</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={handleResendOtp} disabled={resendSeconds > 0}>
                  <Text style={{ color: resendSeconds > 0 ? "#888" : "#0d493d" }}>
                    {resendSeconds > 0 ? `Resend in ${resendSeconds}s` : "Resend OTP"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            /* ---------------- PHONE INPUT ---------------- */
            <View>
              <View
                style={{
                  flexDirection: "row",
                  borderBottomWidth: 1,
                  borderColor: "#ccc",
                  paddingBottom: 8,
                  alignItems: "center",
                }}
              >
                {/* Country selector */}
                <TouchableOpacity onPress={() => setShowCountryPicker(true)}>
                  <Text style={{ fontSize: 22, marginRight: 8 }}>
                    {country.flag} +{country.callingCode?.[0]}
                  </Text>
                </TouchableOpacity>

                {/* Phone number input */}
                <TextInput
                  placeholder="Phone number"
                  keyboardType="phone-pad"
                  value={phoneNumber}
                  onChangeText={(t) => setPhoneNumber(t.replace(/[^\d]/g, ""))}
                  style={{ flex: 1, fontSize: 18 }}
                  maxLength={15}
                />
              </View>

              {/* SEND OTP */}
              <TouchableOpacity
                onPress={handleSendOtp}
                disabled={loading}
                style={{
                  backgroundColor: "#0d493d",
                  paddingVertical: 14,
                  borderRadius: 16,
                  alignItems: "center",
                  marginTop: 20,
                }}
              >
                {loading ? <ActivityIndicator color="white" /> : (
                  <Text style={{ color: "white", fontSize: 18, fontWeight: "600" }}>
                    Send OTP
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          )}

          {/* Divider */}
          <View style={{ flexDirection: "row", marginVertical: 18, alignItems: "center" }}>
            <View style={{ flex: 1, height: 1, backgroundColor: "#ccc" }} />
            <Text style={{ marginHorizontal: 12, color: "#777" }}>OR</Text>
            <View style={{ flex: 1, height: 1, backgroundColor: "#ccc" }} />
          </View>

          {/* ---------------- EMAIL LOGIN ---------------- */}
          <TextInput
            placeholder="Email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            style={{
              borderBottomWidth: 1,
              borderColor: "#ccc",
              paddingBottom: 8,
              fontSize: 18,
              marginBottom: 12,
            }}
          />

          <TextInput
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={{
              borderBottomWidth: 1,
              borderColor: "#ccc",
              paddingBottom: 8,
              fontSize: 18,
              marginBottom: 12,
            }}
          />

          {/* Email Sign-in */}
          <TouchableOpacity
            onPress={handleEmailLogin}
            disabled={loading}
            style={{
              backgroundColor: "#0d493d",
              paddingVertical: 14,
              borderRadius: 16,
              alignItems: "center",
              marginTop: 10,
            }}
          >
            {loading ? <ActivityIndicator color="white" /> : (
              <Text style={{ color: "white", fontSize: 18, fontWeight: "600" }}>
                Sign In with Email
              </Text>
            )}
          </TouchableOpacity>

          {/* Go to Signup */}
          <TouchableOpacity
            onPress={() => router.push("./signup")}
            style={{
              marginTop: 12,
              paddingVertical: 14,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: "#0d493d",
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#0d493d", fontSize: 18, fontWeight: "600" }}>
              Don't have an account? Sign Up
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default memo(Signin);