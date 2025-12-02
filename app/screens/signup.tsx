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
  ActivityIndicator,
  ScrollView,
  Dimensions
} from "react-native";
import CountryPicker, { CountryCode } from "react-native-country-picker-modal";
import { FontAwesome } from "@expo/vector-icons";
import { signUpWithEmail } from "../../utils/twilioAuth";

const windowDimensions = Dimensions.get('window');
const screenWidth = windowDimensions.width;
const screenHeight = windowDimensions.height;

const Signup = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // State for form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [countryCode, setCountryCode] = useState<CountryCode>("IN");
  const [country, setCountry] = useState({
    cca2: "IN",
    callingCode: ["91"],
    name: "India",
  });
  const [phoneNumber, setPhoneNumber] = useState("");
  
  // New patient profile fields
  const [bloodGroup, setBloodGroup] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [allergies, setAllergies] = useState("");
  const [location, setLocation] = useState(""); // Added location field
  
  // UI states
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showOptionalFields, setShowOptionalFields] = useState(false);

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

  // Check if email or phone number already exists
  const checkUserExists = useCallback(async (email: string, phone: string) => {
    try {
      const response = await fetch(`${process.env.EXPO_PUBLIC_API_BASE_URL || 'http://10.0.2.2:5000'}/api/auth/check-user`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, phone }),
      });

      const data = await response.json();
      
      if (response.ok) {
        return { exists: data.exists, message: data.message };
      } else {
        return { exists: false, error: data.message };
      }
    } catch (error) {
      console.log("Network error checking user existence:", error);
      return { exists: false, error: 'Network error' };
    }
  }, []);

  // Handle registration
  const handleRegister = useCallback(async () => {
    // Validation
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }
    
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }
    
    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Error", "Please enter a valid email address");
      return;
    }
    
    // Format phone number consistently
    const formattedPhoneNumber = formatPhoneNumber(phoneNumber);
    
    // Check if user already exists
    setLoading(true);
    try {
      const checkResult = await checkUserExists(email, formattedPhoneNumber);
      
      if (checkResult.exists) {
        Alert.alert("Registration Failed", checkResult.message || "User already exists");
        setLoading(false);
        return;
      }
      
      if (checkResult.error) {
        Alert.alert("Error", checkResult.error);
        setLoading(false);
        return;
      }
      
      // Prepare user data including optional profile fields
      const userData = {
        name,
        email,
        password,
        phone: formattedPhoneNumber,
        bloodGroup: bloodGroup || undefined,
        height: height || undefined,
        weight: weight || undefined,
        allergies: allergies || undefined,
        location: location || undefined, // Added location field
      };
      
      // Proceed with registration
      const result = await signUpWithEmail(
        name,
        email,
        password,
        formattedPhoneNumber,
        bloodGroup || undefined,
        height || undefined,
        weight || undefined,
        allergies || undefined,
        location || undefined // Added location parameter
      );
      
      if (result.success) {
        Alert.alert(
          "Success", 
          "Account created successfully!",
          [
            {
              text: "Continue",
              onPress: () => router.replace('/(tabs)/home')
            }
          ]
        );
      } else {
        Alert.alert("Registration Failed", result.error || "Failed to create account");
      }
    } catch (error) {
      Alert.alert("Error", "An error occurred during registration");
    } finally {
      setLoading(false);
    }
  }, [name, email, password, confirmPassword, phoneNumber, bloodGroup, height, weight, allergies, location, formatPhoneNumber, checkUserExists, router]);

  return (
    <View style={{ flex: 1, backgroundColor: 'white', paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <StatusBar style="dark" />

      {/* Top Section - Responsive height based on screen size */}
      {/* <View style={{ height: screenHeight * 0.25, width: '100%' }}>
        <Image
          source={require("../../assets/images/teams.jpeg")}
          style={{ width: '100%', height: '100%' }}
          resizeMode="cover"
        />
      </View> */}

      {/* Scrollable Content with responsive padding */}
      <ScrollView 
        contentContainerStyle={{ 
          paddingHorizontal: screenWidth * 0.05, // 5% of screen width
          paddingTop: 20,
          paddingBottom: 30
        }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={{ fontSize: Math.max(24, screenWidth * 0.09), fontWeight: 'bold', marginBottom: 10 }}>Create Account</Text>
        <Text style={{ fontSize: Math.max(14, screenWidth * 0.04), color: '#6b7280', marginBottom: 20 }}>Join Aarogyam today for better healthcare</Text>

        {/* Name Input */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: Math.max(16, screenWidth * 0.045), fontWeight: '500', marginBottom: 8 }}>Full Name *</Text>
          <TextInput
            placeholder="Enter your full name"
            style={{ 
              borderBottomWidth: 1, 
              borderBottomColor: '#d1d5db', 
              paddingBottom: 10, 
              fontSize: Math.max(16, screenWidth * 0.045) 
            }}
            value={name}
            onChangeText={setName}
          />
        </View>

        {/* Email Input */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: Math.max(16, screenWidth * 0.045), fontWeight: '500', marginBottom: 8 }}>Email *</Text>
          <TextInput
            placeholder="Enter your email"
            keyboardType="email-address"
            style={{ 
              borderBottomWidth: 1, 
              borderBottomColor: '#d1d5db', 
              paddingBottom: 10, 
              fontSize: Math.max(16, screenWidth * 0.045) 
            }}
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* Phone Number Input */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: Math.max(16, screenWidth * 0.045), fontWeight: '500', marginBottom: 8 }}>Phone Number *</Text>
          <View style={{ 
            flexDirection: 'row', 
            alignItems: 'center', 
            borderBottomWidth: 1, 
            borderBottomColor: '#d1d5db', 
            paddingBottom: 10 
          }}>
            <CountryPicker
              countryCode={countryCode}
              withFlag
              withCallingCode
              withFilter
              withEmoji
              onSelect={onSelect}
              containerButtonStyle={{
                marginRight: 10
              }}
            />
            <Text style={{ 
              fontSize: Math.max(16, screenWidth * 0.045), 
              fontWeight: '500', 
              marginRight: 10 
            }}>
              +{country?.callingCode?.[0] || "91"}
            </Text>
            <TextInput
              placeholder="Enter your phone number"
              keyboardType="phone-pad"
              style={{ 
                flex: 1, 
                fontSize: Math.max(16, screenWidth * 0.045) 
              }}
              value={phoneNumber}
              onChangeText={setPhoneNumber}
            />
          </View>
        </View>

        {/* Location Input */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: Math.max(16, screenWidth * 0.045), fontWeight: '500', marginBottom: 8 }}>Location</Text>
          <TextInput
            placeholder="Enter your city/state"
            style={{ 
              borderBottomWidth: 1, 
              borderBottomColor: '#d1d5db', 
              paddingBottom: 10, 
              fontSize: Math.max(16, screenWidth * 0.045) 
            }}
            value={location}
            onChangeText={setLocation}
          />
        </View>

        {/* Password Input */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: Math.max(16, screenWidth * 0.045), fontWeight: '500', marginBottom: 8 }}>Password *</Text>
          <View style={{ 
            flexDirection: 'row', 
            alignItems: 'center', 
            borderBottomWidth: 1, 
            borderBottomColor: '#d1d5db', 
            paddingBottom: 10 
          }}>
            <TextInput
              placeholder="Enter your password"
              secureTextEntry={!showPassword}
              style={{ 
                flex: 1, 
                fontSize: Math.max(16, screenWidth * 0.045) 
              }}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <FontAwesome 
                name={showPassword ? "eye-slash" : "eye"} 
                size={Math.max(20, screenWidth * 0.06)} 
                color="gray" 
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Confirm Password Input */}
        <View style={{ marginBottom: 25 }}>
          <Text style={{ fontSize: Math.max(16, screenWidth * 0.045), fontWeight: '500', marginBottom: 8 }}>Confirm Password *</Text>
          <View style={{ 
            flexDirection: 'row', 
            alignItems: 'center', 
            borderBottomWidth: 1, 
            borderBottomColor: '#d1d5db', 
            paddingBottom: 10 
          }}>
            <TextInput
              placeholder="Confirm your password"
              secureTextEntry={!showPassword}
              style={{ 
                flex: 1, 
                fontSize: Math.max(16, screenWidth * 0.045) 
              }}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <FontAwesome 
                name={showPassword ? "eye-slash" : "eye"} 
                size={Math.max(20, screenWidth * 0.06)} 
                color="gray" 
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Toggle for Optional Fields */}
        <TouchableOpacity 
          style={{ marginBottom: 20 }}
          onPress={() => setShowOptionalFields(!showOptionalFields)}
        >
          <Text style={{ 
            color: '#3b82f6', 
            fontWeight: '500',
            fontSize: Math.max(16, screenWidth * 0.045)
          }}>
            {showOptionalFields ? "Hide Optional Health Information" : "+Add More Health Information"}
          </Text>
        </TouchableOpacity>

        {/* Optional Health Information Fields */}
        {showOptionalFields && (
          <>
            {/* Blood Group Input */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{ fontSize: Math.max(16, screenWidth * 0.045), fontWeight: '500', marginBottom: 8 }}>Blood Group</Text>
              <TextInput
                placeholder="Enter your blood group (e.g., O+, AB-)"
                style={{ 
                  borderBottomWidth: 1, 
                  borderBottomColor: '#d1d5db', 
                  paddingBottom: 10, 
                  fontSize: Math.max(16, screenWidth * 0.045) 
                }}
                value={bloodGroup}
                onChangeText={setBloodGroup}
              />
            </View>

            {/* Height Input */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{ fontSize: Math.max(16, screenWidth * 0.045), fontWeight: '500', marginBottom: 8 }}>Height</Text>
              <TextInput
                placeholder="Enter your height (e.g., 5'10&quot; or 178 cm)"
                style={{ 
                  borderBottomWidth: 1, 
                  borderBottomColor: '#d1d5db', 
                  paddingBottom: 10, 
                  fontSize: Math.max(16, screenWidth * 0.045) 
                }}
                value={height}
                onChangeText={setHeight}
              />
            </View>

            {/* Weight Input */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{ fontSize: Math.max(16, screenWidth * 0.045), fontWeight: '500', marginBottom: 8 }}>Weight</Text>
              <TextInput
                placeholder="Enter your weight (e.g., 70 kg or 154 lbs)"
                style={{ 
                  borderBottomWidth: 1, 
                  borderBottomColor: '#d1d5db', 
                  paddingBottom: 10, 
                  fontSize: Math.max(16, screenWidth * 0.045) 
                }}
                value={weight}
                onChangeText={setWeight}
              />
            </View>

            {/* Allergies Input */}
            <View style={{ marginBottom: 25 }}>
              <Text style={{ fontSize: Math.max(16, screenWidth * 0.045), fontWeight: '500', marginBottom: 8 }}>Allergies</Text>
              <TextInput
                placeholder="List any allergies (if none, leave blank)"
                style={{ 
                  borderBottomWidth: 1, 
                  borderBottomColor: '#d1d5db', 
                  paddingBottom: 10, 
                  fontSize: Math.max(16, screenWidth * 0.045) 
                }}
                value={allergies}
                onChangeText={setAllergies}
              />
            </View>
          </>
        )}

        {/* Register Button */}
        <TouchableOpacity
          style={{ 
            backgroundColor: '#0d493d', 
            paddingVertical: 16, 
            borderRadius: 12, 
            marginBottom: 15,
            alignItems: 'center'
          }}
          onPress={handleRegister}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={{ 
              color: 'white', 
              fontSize: Math.max(16, screenWidth * 0.045), 
              fontWeight: '600' 
            }}>
              Create Account
            </Text>
          )}
        </TouchableOpacity>

        {/* Sign In Link */}
        <TouchableOpacity
          style={{ 
            marginTop: 10, 
            backgroundColor: 'white', 
            borderWidth: 1, 
            borderColor: '#0d493d', 
            paddingVertical: 16, 
            borderRadius: 12,
            alignItems: 'center'
          }}
          onPress={() => router.push('./signin')}
        >
          <Text style={{ 
            color: '#0d493d', 
            fontSize: Math.max(16, screenWidth * 0.045), 
            fontWeight: '600' 
          }}>
            Already have an account? Sign In
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default memo(Signup);