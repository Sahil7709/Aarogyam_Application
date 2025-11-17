import { useRouter } from "expo-router";
import { X } from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PrivacyPolicy() {
  const router = useRouter();

  const privacySections = [
    {
      title: "Information We Collect",
      content: "We collect information you provide directly to us, such as when you create an account, book appointments, or communicate with us. This includes your name, email address, phone number, and health information necessary for providing healthcare services."
    },
    {
      title: "How We Use Your Information",
      content: "We use your information to provide, maintain, and improve our services, to process appointments, to communicate with you about your health, and to comply with legal obligations. We never sell your personal information to third parties."
    },
    {
      title: "Information Sharing and Disclosure",
      content: "We may share your information with healthcare providers for treatment purposes, with service providers who assist us in operating our platform, and as required by law. We implement strict security measures to protect your data."
    },
    {
      title: "Data Security",
      content: "We implement industry-standard security measures to protect your personal and health information. This includes encryption, secure servers, and regular security audits. However, no method of transmission over the Internet is 100% secure."
    },
    {
      title: "Your Rights",
      content: "You have the right to access, update, or delete your personal information. You can also opt-out of certain communications and control how your data is used. Contact our support team to exercise these rights."
    },
    {
      title: "Children's Privacy",
      content: "Our services are not intended for individuals under 18 years of age. We do not knowingly collect personal information from children. If we become aware that we have collected information from a child, we will delete it promptly."
    },
    {
      title: "Changes to This Policy",
      content: "We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the 'Last Updated' date. We encourage you to review this policy periodically."
    }
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Privacy Policy</Text>
            <Text className="text-gray-500">Last updated: November 17, 2025</Text>
          </View>
          <TouchableOpacity 
            className="bg-white p-3 rounded-full shadow-sm"
            onPress={() => router.back()}
          >
            <X size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Privacy Content */}
        <View className="bg-white rounded-2xl p-5 mb-6 shadow-sm">
          <Text className="text-gray-600 mb-6">
            This Privacy Policy describes how Aarogyam Healthcare ('we', 'our', or 'us') 
            collects, uses, and shares your personal information when you use our mobile 
            application and related services.
          </Text>
          
          {privacySections.map((section, index) => (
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
            If you have any questions about this Privacy Policy, please contact us:
          </Text>
          <Text className="text-gray-900 font-medium">Email: privacy@aarogyam.com</Text>
          <Text className="text-gray-900 font-medium mt-1">Phone: +91 9876543210</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}