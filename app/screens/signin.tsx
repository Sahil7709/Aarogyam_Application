import React, { useState, useCallback, memo } from "react";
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
  ActivityIndicator
} from "react-native";
import CountryPicker, { CountryCode } from "react-native-country-picker-modal";
import { FontAwesome } from "@expo/vector-icons";
import { sendOtpToPhone, signInWithEmail, confirmOtp, checkPhoneNumberRegistration } from "../../utils/twilioAuth";

const Signin = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // State for email/password login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // State for phone OTP login
  const [countryCode, setCountryCode] = useState<CountryCode>("IN");
  const [country, setCountry] = useState({
    cca2: "IN",
    callingCode: ["91"],
    name: "India",
  });
  const [phoneNumber, setPhoneNumber] = useState("");
  
  // UI states
  const [loading, setLoading] = useState(false);
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [otp, setOtp] = useState("");

  const onSelect = useCallback((country: any) => {
    setCountryCode(country.cca2);
    setCountry(country);
  }, []);

  // Format phone number consistently
  const formatPhoneNumber = useCallback((phone: string) => {
    let formattedPhoneNumber = phone.replace(/\s+/g, '').trim();
    if (!formattedPhoneNumber.startsWith('+')) {
      // If no country code, assume India (+91)
      if (formattedPhoneNumber.length === 10) {
        formattedPhoneNumber = '+91' + formattedPhoneNumber;
      } else {
        formattedPhoneNumber = `+${country?.callingCode?.[0] || "91"}${formattedPhoneNumber}`;
      }
    }
    return formattedPhoneNumber;
  }, [country]);

  // Handle email/password login
  const handleEmailLogin = useCallback(async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password");
      return;
    }
    
    setLoading(true);
    try {
      const result = await signInWithEmail(email, password);
      if (result.success) {
        // Navigate to home page after successful login
        router.replace('/(tabs)/home');
      } else {
        Alert.alert("Login Failed", result.error || "Invalid credentials");
      }
    } catch (error) {
      Alert.alert("Error", "An error occurred during login");
    } finally {
      setLoading(false);
    }
  }, [email, password, router]);

  // Handle phone number submission for OTP
  const handleSendOtp = useCallback(async () => {
    if (!phoneNumber) {
      Alert.alert("Error", "Please enter your phone number");
      return;
    }
    
    const formattedPhoneNumber = formatPhoneNumber(phoneNumber);
    
    setLoading(true);
    try {
      // Check if phone number is registered first
      const checkResult = await checkPhoneNumberRegistration(formattedPhoneNumber);
      if (!checkResult.registered) {
        Alert.alert("Error", checkResult.message || "Phone number not registered. Please sign up first.");
        setLoading(false);
        return;
      }
      
      // Proceed with sending OTP
      const result = await sendOtpToPhone(formattedPhoneNumber);
      if (result.success) {
        setShowOtpInput(true);
        Alert.alert("OTP Sent", "Please check your phone for the verification code");
      } else {
        Alert.alert("Error", result.error || "Failed to send OTP");
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      Alert.alert("Error", "An error occurred while sending OTP. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, [phoneNumber, formatPhoneNumber]);

  // Handle OTP verification
  const handleVerifyOtp = useCallback(async () => {
    if (!otp) {
      Alert.alert("Error", "Please enter the OTP");
      return;
    }
    
    const formattedPhoneNumber = formatPhoneNumber(phoneNumber);
    
    setLoading(true);
    try {
      const result = await confirmOtp(otp, formattedPhoneNumber);
      if (result.success) {
        // Navigate to home page after successful OTP verification
        router.replace('/(tabs)/home');
      } else {
        Alert.alert("Verification Failed", result.error || "Invalid OTP");
      }
    } catch (error) {
      Alert.alert("Error", "An error occurred during verification");
    } finally {
      setLoading(false);
    }
  }, [otp, phoneNumber, formatPhoneNumber, router]);

  return (
    <View style={{ flex: 1, backgroundColor: 'white', paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <StatusBar style="dark" />

      {/* Top Section */}
      {/* Top Image */}
      <View className="flex-[0.4] w-full ">
        <Image
          source={require("../../assets/images/teams.jpeg")}
          className="w-full h-full"
          resizeMode="cover"
        />
      </View>

      {/* Bottom Section */}
      <View className="flex-[0.5] justify-start px-7 mt-4">
        <Text className="text-4xl font-bold mb-2">Get Control with Aarogyam</Text>

        {showOtpInput ? (
          // OTP Verification Section
          <View>
            <Text className="text-lg font-medium mb-3">Enter OTP</Text>
            <TextInput
              placeholder="Enter 6-digit code"
              keyboardType="number-pad"
              className="border-b border-gray-300 pb-2 text-lg mb-5"
              value={otp}
              onChangeText={setOtp}
              maxLength={6}
            />
            
            <TouchableOpacity
              className="bg-[#0d493d] py-4 rounded-2xl mt-3"
              onPress={handleVerifyOtp}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white text-lg font-semibold text-center">
                  Verify OTP
                </Text>
              )}
            </TouchableOpacity>
            
            <TouchableOpacity
              className="mt-3"
              onPress={() => setShowOtpInput(false)}
            >
              <Text className="text-[#0d493d] text-center">Back to phone number</Text>
            </TouchableOpacity>
          </View>
        ) : (
          // Phone Number Input Section
          <View>
            {/* Country Picker + Phone Input */}
            <View className="flex-row items-center border-b border-gray-300 pb-2">
              <CountryPicker
                countryCode={countryCode}
                withFlag
                withCallingCode
                withFilter
                withEmoji
                onSelect={onSelect}
              />
              <Text className="text-lg font-medium mr-2">
                +{country?.callingCode?.[0] || "91"}
              </Text>

              <TextInput
                placeholder="Enter your phone number"
                keyboardType="phone-pad"
                className="flex-1 text-lg"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
              />
            </View>

            <TouchableOpacity
              className="bg-[#0d493d] py-4 rounded-2xl mt-5"
              onPress={handleSendOtp}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white text-lg font-semibold text-center">
                  Send OTP
                </Text>
              )}
            </TouchableOpacity>
          </View>
        )}

        {/* Divider */}
        <View className="flex-row items-center my-5">
          <View className="flex-1 h-px bg-gray-300"></View>
          <Text className="mx-3 text-gray-500">OR</Text>
          <View className="flex-1 h-px bg-gray-300"></View>
        </View>

        {/* Email/Password Login */}
        <View className="mb-3">
          <TextInput
            placeholder="Email"
            keyboardType="email-address"
            className="border-b border-gray-300 pb-2 text-lg mb-3"
            value={email}
            onChangeText={setEmail}
          />
          
          <TextInput
            placeholder="Password"
            secureTextEntry
            className="border-b border-gray-300 pb-2 text-lg mb-3"
            value={password}
            onChangeText={setPassword}
          />
          
          <TouchableOpacity
            className="bg-[#0d493d] py-4 rounded-2xl mt-3"
            onPress={handleEmailLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white text-lg font-semibold text-center">
                Sign In with Email
              </Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Sign Up Link */}
        <TouchableOpacity
          className="mt-3 bg-white border border-[#0d493d] py-4 rounded-2xl"
          onPress={() => router.push('./signup')}
        >
          <Text className="text-[#0d493d] text-center font-semibold text-lg">
            Don't have an account? Sign Up
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default memo(Signin);