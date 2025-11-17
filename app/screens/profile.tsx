import { useRouter } from "expo-router";
import { Calendar, Droplets, Mail, MapPin, Phone, Scale, User } from "lucide-react-native";
import React, { useState } from "react";
import {
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EditProfile() {
  const router = useRouter();
  
  const [profileData, setProfileData] = useState({
    fullName: "John Doe",
    email: "john.doe@email.com",
    phone: "+91 9876543210",
    address: "New Delhi, India",
    dateOfBirth: "15/06/1990",
    bloodGroup: "O+",
    height: "5'10\"",
    weight: "70 kg",
  });

  const handleSave = () => {
    // Save profile data logic would go here
    console.log("Profile data saved:", profileData);
    router.back();
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <TouchableOpacity onPress={() => router.back()}>
            <Text className="text-teal-600 font-medium">Cancel</Text>
          </TouchableOpacity>
          <Text className="text-xl font-bold text-gray-900">Edit Profile</Text>
          <TouchableOpacity onPress={handleSave}>
            <Text className="text-teal-600 font-medium">Save</Text>
          </TouchableOpacity>
        </View>

        {/* Profile Picture */}
        <View className="items-center mb-8">
          <View className="w-24 h-24 bg-teal-100 rounded-full items-center justify-center mb-4">
            <User size={40} color="#0f766e" />
          </View>
          <TouchableOpacity>
            <Text className="text-teal-600 font-medium">Change Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Form Fields */}
        <View className="space-y-5">
          <InputField
            label="Full Name"
            icon={<User size={20} color="#9ca3af" />}
            value={profileData.fullName}
            onChangeText={(text) => setProfileData({...profileData, fullName: text})}
          />
          
          <InputField
            label="Email"
            icon={<Mail size={20} color="#9ca3af" />}
            value={profileData.email}
            onChangeText={(text) => setProfileData({...profileData, email: text})}
            keyboardType="email-address"
          />
          
          <InputField
            label="Phone"
            icon={<Phone size={20} color="#9ca3af" />}
            value={profileData.phone}
            onChangeText={(text) => setProfileData({...profileData, phone: text})}
            keyboardType="phone-pad"
          />
          
          <InputField
            label="Address"
            icon={<MapPin size={20} color="#9ca3af" />}
            value={profileData.address}
            onChangeText={(text) => setProfileData({...profileData, address: text})}
          />
          
          <InputField
            label="Date of Birth"
            icon={<Calendar size={20} color="#9ca3af" />}
            value={profileData.dateOfBirth}
            onChangeText={(text) => setProfileData({...profileData, dateOfBirth: text})}
          />
          
          <InputField
            label="Blood Group"
            icon={<Droplets size={20} color="#9ca3af" />}
            value={profileData.bloodGroup}
            onChangeText={(text) => setProfileData({...profileData, bloodGroup: text})}
          />
          
          <View className="flex-row space-x-4">
            <View className="flex-1">
              <InputField
                label="Height"
                icon={<Scale size={20} color="#9ca3af" />}
                value={profileData.height}
                onChangeText={(text) => setProfileData({...profileData, height: text})}
              />
            </View>
            
            <View className="flex-1">
              <InputField
                label="Weight"
                icon={<Scale size={20} color="#9ca3af" />}
                value={profileData.weight}
                onChangeText={(text) => setProfileData({...profileData, weight: text})}
              />
            </View>
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity
          className="bg-teal-600 py-4 rounded-2xl mt-8 mb-6"
          onPress={handleSave}
        >
          <Text className="text-white text-center font-bold text-lg">Save Changes</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// Input Field Component
const InputField = ({ 
  label, 
  icon, 
  value, 
  onChangeText,
  keyboardType = "default"
}: {
  label: string;
  icon: React.ReactNode;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: "default" | "email-address" | "phone-pad";
}) => (
  <View>
    <Text className="text-gray-700 mb-2 font-medium">{label}</Text>
    <View className="flex-row items-center bg-white rounded-xl px-4 py-3 shadow-sm">
      {icon}
      <TextInput
        className="flex-1 ml-3 text-gray-700"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
      />
    </View>
  </View>
);