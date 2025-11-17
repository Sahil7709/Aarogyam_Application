import { useRouter } from "expo-router";
import { X } from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TermsConditions() {
  const router = useRouter();

  const termsSections = [
    {
      title: "Acceptance of Terms",
      content: "By accessing or using the Aarogyam Healthcare application, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, you may not use our services."
    },
    {
      title: "Description of Service",
      content: "Aarogyam Healthcare provides a platform for connecting patients with healthcare providers, managing medical records, booking appointments, and accessing health information. The services are for informational purposes only and do not constitute medical advice."
    },
    {
      title: "User Responsibilities",
      content: "You are responsible for maintaining the confidentiality of your account credentials, providing accurate information, and complying with all applicable laws. You agree not to misuse the services or interfere with other users."
    },
    {
      title: "Medical Disclaimer",
      content: "The information provided through our services is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition."
    },
    {
      title: "Appointment Booking",
      content: "When booking appointments through our platform, you agree to provide accurate information and to arrive on time. Cancellation and rescheduling are subject to the healthcare provider's policies."
    },
    {
      title: "Payment Terms",
      content: "All payments for services are processed through secure third-party payment processors. Fees are non-refundable except as required by law or as specified in our cancellation policy."
    },
    {
      title: "Intellectual Property",
      content: "All content, trademarks, and intellectual property rights in the Aarogyam Healthcare application are owned by or licensed to us. You may not use our intellectual property without prior written consent."
    },
    {
      title: "Limitation of Liability",
      content: "To the maximum extent permitted by law, Aarogyam Healthcare shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or business opportunities."
    },
    {
      title: "Termination",
      content: "We reserve the right to suspend or terminate your access to our services at any time, without notice, for conduct that we believe violates these Terms or is harmful to other users."
    },
    {
      title: "Governing Law",
      content: "These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions."
    }
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Terms & Conditions</Text>
            <Text className="text-gray-500">Last updated: November 17, 2025</Text>
          </View>
          <TouchableOpacity 
            className="bg-white p-3 rounded-full shadow-sm"
            onPress={() => router.back()}
          >
            <X size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Terms Content */}
        <View className="bg-white rounded-2xl p-5 mb-6 shadow-sm">
          <Text className="text-gray-600 mb-6">
            Please read these Terms and Conditions carefully before using the Aarogyam Healthcare 
            application operated by Aarogyam Healthcare Private Limited.
          </Text>
          
          {termsSections.map((section, index) => (
            <View key={index} className="mb-6">
              <Text className="text-lg font-bold text-gray-900 mb-3">{section.title}</Text>
              <Text className="text-gray-600">{section.content}</Text>
            </View>
          ))}
        </View>

        {/* Contact */}
        <View className="bg-white rounded-2xl p-5 mb-6 shadow-sm">
          <Text className="text-lg font-bold text-gray-900 mb-3">Contact Us</Text>
          <Text className="text-gray-600 mb-4">
            If you have any questions about these Terms and Conditions, please contact us:
          </Text>
          <Text className="text-gray-900 font-medium">Email: terms@aarogyam.com</Text>
          <Text className="text-gray-900 font-medium mt-1">Phone: +91 9876543210</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}