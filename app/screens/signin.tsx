import { FontAwesome } from "@expo/vector-icons";
import * as Google from "expo-auth-session/providers/google";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as WebBrowser from "expo-web-browser";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import CountryPicker, { CountryCode } from "react-native-country-picker-modal";
import { SafeAreaView } from "react-native-safe-area-context";
import { signInWithEmail, signInWithGoogle, signUpWithEmail } from "../utils/auth";
import { isTablet } from "../utils/responsive";

const Signin = () => {
  const router = useRouter();
  const isTabletDevice = isTablet();

  // 🇮🇳 Default: India
  const [countryCode, setCountryCode] = useState<CountryCode>("IN");
  const [country, setCountry] = useState({
    cca2: "IN",
    callingCode: ["91"],
    name: "India",
  });
  const [phoneNumber, setPhoneNumber] = useState("");

  const onSelect = (country: any) => {
    setCountryCode(country.cca2);
    setCountry(country);
  };

  // Email/password state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Complete any pending web-browser auth sessions
  WebBrowser.maybeCompleteAuthSession();

  // Configure Google auth request
  // TODO: Replace these placeholder client IDs with your actual Google Client IDs from Firebase Console
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    // Web Client ID - Used for web/Expo Go on Android
    clientId: "628461772908-pi0qsa01fhee6b6uv87bp55r07f4od5c.apps.googleusercontent.com",
    // iOS Client ID - Used for iOS platform (get from Google Cloud Console)
    iosClientId: "628461772908-pi0qsa01fhee6b6uv87bp55r07f4od5c.apps.googleusercontent.com",
    // Android Client ID - Used for native Android builds (get from Google Cloud Console)
    androidClientId: "628461772908-pi0qsa01fhee6b6uv87bp55r07f4od5c.apps.googleusercontent.com",
  });

  useEffect(() => {
    const handleGoogleSignIn = async () => {
      if (response?.type === "success") {
        setLoading(true);
        try {
          const { id_token } = response.params;
          await signInWithGoogle(id_token);
          router.push("/(tabs)/home");
        } catch (error: any) {
          console.error("Google sign-in error:", error);
          setErrorMessage(error.message || "Failed to sign in with Google");
        } finally {
          setLoading(false);
        }
      }
    };

    handleGoogleSignIn();
  }, [response]);

  const handleEmailSignIn = async () => {
    setErrorMessage(null);
    
    // Validate inputs
    if (!email || !email.trim()) {
      setErrorMessage("Please enter your email");
      return;
    }
    if (!password || !password.trim()) {
      setErrorMessage("Please enter your password");
      return;
    }
    
    setLoading(true);
    try {
      await signInWithEmail(email.trim(), password);
      router.push("/(tabs)/home");
    } catch (error: any) {
      console.error("Email sign-in error:", error);
      setErrorMessage(error.message || "Failed to sign in with email");
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSignUp = async () => {
    setErrorMessage(null);
    
    // Validate inputs
    if (!email || !email.trim()) {
      setErrorMessage("Please enter your email");
      return;
    }
    if (!password || !password.trim()) {
      setErrorMessage("Please enter your password");
      return;
    }
    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters");
      return;
    }
    
    setLoading(true);
    try {
      await signUpWithEmail(email.trim(), password);
      router.push("/(tabs)/home");
    } catch (error: any) {
      console.error("Email sign-up error:", error);
      setErrorMessage(error.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignInPress = async () => {
    setErrorMessage(null);
    if (request) {
      await promptAsync();
    } else {
      setErrorMessage("Google Sign-In not ready. Please try again.");
    }
  };

  // Handle mobile number continue - navigate to OTP screen
  const handleMobileContinue = () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      setErrorMessage("Please enter a valid phone number");
      return;
    }
    // Navigate to OTP screen with phone number as parameter
    // Combine country code and phone number
    const fullPhoneNumber = `${country?.callingCode?.[0] || "91"}${phoneNumber}`;
    router.push({
      pathname: "../screens/otp",
      params: { phoneNumber: fullPhoneNumber }
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="dark" />

      {/* Top Section with Glass Effect */}
      <View className="flex-[0.2] w-full relative">
        <Image
          source={require("../../assets/images/team.png")}
          className="w-full h-full"
          resizeMode="cover"
        />
        {/* Glass overlay with dark green theme */}
        <View 
          className="absolute inset-0 rounded-b-3xl"
          style={{
            borderWidth: 1,
            borderColor: 'rgba(13, 148, 136, 0.1)',
          }}
        />
      </View>

      {/* Bottom Section with Glass Effect */}
      <View 
        className="flex-[0.6] justify-start px-6 pt-6 rounded-t-3xl"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          borderWidth: 1,
          borderColor: 'rgba(13, 148, 136, 0.1)', // Dark green border
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -5 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 5,
        }}
      >
        <Text className="text-2xl font-bold mb-5 text-gray-700">Get Control with Aarogyam</Text>

        {/* Country Picker + Phone Input with Glass Effect */}
        <View 
          className="flex-row items-center border border-gray-200 rounded-xl px-4 py-2 mb-4"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
          }}
        >
          <CountryPicker
            countryCode={countryCode}
            withFlag
            withCallingCode
            withFilter
            withEmoji
            onSelect={onSelect}
            theme={{
              fontSize: 16,
            }}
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

        {/* Continue Button for Mobile */}
        <TouchableOpacity
          className="bg-teal-600 py-3 rounded-xl mb-4 items-center justify-center"
          onPress={handleMobileContinue}
          activeOpacity={0.8}
          disabled={loading}
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}
        >
          <Text className="text-white font-semibold text-lg">Continue</Text>
        </TouchableOpacity>

        <Text className="text-lg font-medium mt-2 text-gray-500 text-center mb-4">
          Or connect with social media
        </Text>

        {/* Email / Password Inputs with Glass Effect */}
        <View className="mb-4">
          <View 
            className="border border-gray-200 rounded-xl mb-3"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.7)',
            }}
          >
            <TextInput
              placeholder="Email"
              keyboardType="email-address"
              className="p-4 text-lg"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View 
            className="border border-gray-200 rounded-xl"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.7)',
            }}
          >
            <TextInput
              placeholder="Password"
              secureTextEntry
              className="p-4 text-lg"
              value={password}
              onChangeText={setPassword}
            />
          </View>

          {errorMessage ? (
            <Text className="text-red-500 mt-2 text-center">{errorMessage}</Text>
          ) : null}

          <View className="flex-row mt-4">
            <TouchableOpacity
              className="flex-1 bg-teal-600 py-4 rounded-xl mr-2 items-center justify-center" // Dark green button
              onPress={handleEmailSignIn}
              activeOpacity={0.8}
              disabled={loading}
              style={{
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 3,
              }}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-semibold text-lg">Sign in</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-1 bg-teal-500 py-4 rounded-xl ml-2 items-center justify-center" // Dark green button
              onPress={handleEmailSignUp}
              activeOpacity={0.8}
              disabled={loading}
              style={{
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 3,
              }}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-semibold text-lg">Sign up</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Social Login Buttons */}
        <View className="mt-2">
          {/* Google Button with Glass Effect and dark green theme */}
          <TouchableOpacity
            className="flex-row justify-center items-center rounded-2xl py-4 mb-3"
            onPress={handleGoogleSignInPress}
            disabled={!request || loading}
            activeOpacity={0.8}
            style={{
              backgroundColor: 'rgba(13, 148, 136, 0.9)', // Dark green
              borderWidth: 1,
              borderColor: 'rgba(255, 255, 255, 0.3)',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <FontAwesome name="google" size={24} color="white" style={{ marginRight: 12 }} />
                <Text className="text-white text-lg font-semibold">
                  Continue with Google
                </Text>
              </>
            )}
          </TouchableOpacity>

          {/* Facebook Button with Glass Effect and dark green theme */}
          <TouchableOpacity
            className="flex-row justify-center items-center rounded-2xl py-4"
            onPress={() => router.push("./team")}
            activeOpacity={0.8}
            disabled={loading}
            style={{
              backgroundColor: 'rgba(13, 148, 136, 0.7)', // Dark green
              borderWidth: 1,
              borderColor: 'rgba(255, 255, 255, 0.3)',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <FontAwesome name="facebook" size={24} color="white" style={{ marginRight: 12 }} />
            <Text className="text-white text-lg font-semibold">
              Continue with Facebook
            </Text>
          </TouchableOpacity>
          
          <View className="flex-row items-center my-4">
            <View className="flex-1 h-px bg-gray-300" />
            <Text className="mx-4 text-gray-500">or</Text>
            <View className="flex-1 h-px bg-gray-300" />
          </View>

          <TouchableOpacity
            className="border border-gray-300 py-4 rounded-xl items-center"
            onPress={() => router.push("../screens/signup")}
            disabled={loading}
          >
            <Text className="text-gray-700 font-semibold text-lg">Create Account</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Signin;