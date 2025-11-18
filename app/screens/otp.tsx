import { useLocalSearchParams, useRouter } from "expo-router";
import { ConfirmationResult } from "firebase/auth";
import React, { useEffect, useRef, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { confirmOtp, sendOtpToPhone } from "../utils/auth";

const OtpScreen = () => {
  const { phoneNumber } = useLocalSearchParams();
  const router = useRouter();

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [confirmation, setConfirmation] =
    useState<ConfirmationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(30);

  const refs = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    sendCode();
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [countdown]);

  const sendCode = async () => {
    try {
      setLoading(true);
      // Ensure phone number starts with +
      const formattedPhoneNumber = phoneNumber?.toString().startsWith('+') 
        ? phoneNumber.toString() 
        : `+${phoneNumber}`;
      const result = await sendOtpToPhone(formattedPhoneNumber);
      setConfirmation(result);
      Alert.alert("OTP Sent", "Check your phone");
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const verify = async () => {
    const code = otp.join("");
    if (code.length !== 6) return Alert.alert("Invalid OTP", "Please enter a 6-digit code");

    if (!confirmation) {
      return Alert.alert("Error", "Confirmation result not found. Please resend OTP.");
    }

    try {
      setLoading(true);
      await confirmOtp(confirmation, code);
      router.replace("/(tabs)/home");
    } catch (err: any) {
      Alert.alert("Error", err.message || "Invalid OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (text: string, index: number) => {
    if (isNaN(Number(text))) return;
    
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      refs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
  };

  return (
    <SafeAreaView className="p-6 bg-white flex-1">
      <View className="flex-1 justify-center">
        <Text className="text-2xl font-bold text-center mb-2 text-gray-800">
          Verify Phone Number
        </Text>
        
        <Text className="text-gray-600 text-center mb-8">
          Enter the 6-digit code sent to {phoneNumber?.toString().startsWith('+') ? phoneNumber : `+${phoneNumber}`}
        </Text>

        {/* OTP Input Fields */}
        <View className="flex-row justify-between mb-8">
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {refs.current[index] = ref;}}
              className="w-12 h-12 border border-gray-300 rounded-lg text-center text-xl font-semibold"
              keyboardType="numeric"
              maxLength={1}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              autoFocus={index === 0}
            />
          ))}
        </View>

        {/* Verify Button */}
        <TouchableOpacity
          className="bg-teal-600 py-4 rounded-xl mb-4 items-center justify-center"
          onPress={verify}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-semibold text-lg">Verify OTP</Text>
          )}
        </TouchableOpacity>

        {/* Resend OTP */}
        <View className="flex-row justify-center items-center">
          <Text className="text-gray-600">Didn't receive the code?</Text>
          <TouchableOpacity 
            onPress={sendCode} 
            disabled={loading || countdown > 0}
            className="ml-2"
          >
            <Text className={`font-semibold ${countdown > 0 ? 'text-gray-400' : 'text-teal-600'}`}>
              {countdown > 0 ? `Resend in ${countdown}s` : "Resend OTP"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Back Button */}
        <TouchableOpacity
          className="mt-6 items-center"
          onPress={() => router.back()}
        >
          <Text className="text-teal-600 font-semibold">Change Phone Number</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default OtpScreen;