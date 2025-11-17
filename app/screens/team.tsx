import { Mail, Phone, User } from "lucide-react-native";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { isTablet } from "../utils/responsive";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  email: string;
  phone: string;
  image?: any;
}

export default function Team() {
  const isTabletDevice = isTablet();

  const teamMembers: TeamMember[] = [
    {
      id: 1,
      name: "Dr. Shashank",
      role: "Chief Medical Officer",
      email: "shashank@aarogyam.com",
      phone: "+91 9876543210",
      image: require("../../assets/images/Waseem_Sir.png")
    },
    {
      id: 2,
      name: "Aastha",
      role: "Healthcare Coordinator",
      email: "aastha@aarogyam.com",
      phone: "+91 9876543211",
      image: require("../../assets/images/Aastha.png")
    },
    {
      id: 3,
      name: "Haider Ali",
      role: "Senior Physician",
      email: "haider@aarogyam.com",
      phone: "+91 9876543212",
      image: require("../../assets/images/Haider_Ali.png")
    },
    {
      id: 4,
      name: "Manoj Agarwal",
      role: "Cardiologist",
      email: "manoj@aarogyam.com",
      phone: "+91 9876543213",
      image: require("../../assets/images/Manoj_Agarwal.jpg")
    },
    {
      id: 5,
      name: "Swati Singh",
      role: "Pediatrician",
      email: "swati@aarogyam.com",
      phone: "+91 9876543214",
      image: require("../../assets/images/Swati_Singh.jpg")
    },
    {
      id: 6,
      name: "Varsha Agarwal",
      role: "Dermatologist",
      email: "varsha@aarogyam.com",
      phone: "+91 9876543215",
      image: require("../../assets/images/Varsha_Agarwal.jpg")
    }
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="px-4 py-6">
        {/* Header */}
        <View className="mb-8">
          <Text className="text-2xl font-bold text-gray-900 mb-2">Our Healthcare Team</Text>
          <Text className="text-gray-600">Meet the dedicated professionals behind your care</Text>
        </View>

        {/* Team Members Grid (2 columns on phone, 3 on tablet) */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {teamMembers.map((member) => (
            <View
              key={member.id}
              className="bg-white rounded-2xl p-4 mb-5 shadow-sm"
              style={{
                flexBasis: isTabletDevice ? '32%' : '48%',
                maxWidth: isTabletDevice ? '32%' : '48%',
                marginBottom: 16,
                shadowColor: '#000',
                shadowOpacity: 0.05,
                shadowRadius: 6,
                shadowOffset: { width: 0, height: 2 },
                elevation: 2,
              }}
            >
              {/* Member Image */}
              {member.image ? (
                <Image
                  source={member.image}
                  className="w-full h-40 rounded-xl mb-4"
                  resizeMode="cover"
                />
              ) : (
                <View className="w-full h-40 bg-teal-100 rounded-xl mb-4 items-center justify-center">
                  <User size={40} color="#0d9488" />
                </View>
              )}

              {/* Member Info */}
              <Text className="text-lg font-bold text-gray-900 mb-1">{member.name}</Text>
              <Text className="text-teal-600 mb-3">{member.role}</Text>

              {/* Contact Options */}
              <View className="flex-row justify-between mt-2">
                <TouchableOpacity className="bg-blue-50 p-2 rounded-full">
                  <Mail size={16} color="#3b82f6" />
                </TouchableOpacity>
                <TouchableOpacity className="bg-green-50 p-2 rounded-full">
                  <Phone size={16} color="#22c55e" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Team Message */}
        <View className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl p-5 mt-6">
          <Text className=" font-bold text-lg mb-2">Our Commitment</Text>
          <Text className="text-teal-400">
            At Aarogyam, our team is dedicated to providing you with the highest quality healthcare services. 
            We believe in compassionate care and personalized treatment for every patient.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}