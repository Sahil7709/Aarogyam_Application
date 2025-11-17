import { useRouter } from "expo-router";
import { Mail, MapPin, Phone, X } from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ContactUs() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const contactInfo = [
    {
      icon: <Phone size={20} color="#0d9488" />,
      title: "Phone",
      detail: "+91 9876543210",
      subtitle: "Mon-Sat, 9AM-8PM"
    },
    {
      icon: <Mail size={20} color="#0d9488" />,
      title: "Email",
      detail: "support@aarogyam.com",
      subtitle: "We reply within 24 hours"
    },
    {
      icon: <MapPin size={20} color="#0d9488" />,
      title: "Address",
      detail: "123 Healthcare Street",
      subtitle: "New Delhi, India - 110001"
    }
  ];

  const handleSubmit = () => {
    // Handle form submission
    console.log("Contact form submitted:", { name, email, subject, message });
    // Reset form
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    // Show success message
    alert("Thank you for contacting us! We'll get back to you soon.");
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Contact Us</Text>
            <Text className="text-gray-500">We'd love to hear from you</Text>
          </View>
          <TouchableOpacity 
            className="bg-white p-3 rounded-full shadow-sm"
            onPress={() => router.back()}
          >
            <X size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Contact Information */}
        <View className="bg-white rounded-2xl p-5 mb-6 shadow-sm">
          <Text className="text-lg font-bold text-gray-900 mb-4">Get in Touch</Text>
          
          {contactInfo.map((item, index) => (
            <View key={index} className="flex-row mb-4">
              <View className="bg-teal-100 w-12 h-12 rounded-full items-center justify-center mr-3">
                {item.icon}
              </View>
              <View className="flex-1">
                <Text className="font-medium text-gray-900">{item.title}</Text>
                <Text className="text-gray-700">{item.detail}</Text>
                <Text className="text-gray-500 text-sm">{item.subtitle}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Contact Form */}
        <View className="bg-white rounded-2xl p-5 mb-6 shadow-sm">
          <Text className="text-lg font-bold text-gray-900 mb-4">Send us a Message</Text>
          
          <View className="mb-4">
            <Text className="text-gray-700 mb-2 font-medium">Full Name</Text>
            <View className="bg-gray-50 rounded-xl px-4 py-3">
              <TextInput
                placeholder="Enter your full name"
                className="text-gray-700"
                value={name}
                onChangeText={setName}
              />
            </View>
          </View>
          
          <View className="mb-4">
            <Text className="text-gray-700 mb-2 font-medium">Email Address</Text>
            <View className="bg-gray-50 rounded-xl px-4 py-3">
              <TextInput
                placeholder="Enter your email"
                keyboardType="email-address"
                className="text-gray-700"
                value={email}
                onChangeText={setEmail}
              />
            </View>
          </View>
          
          <View className="mb-4">
            <Text className="text-gray-700 mb-2 font-medium">Subject</Text>
            <View className="bg-gray-50 rounded-xl px-4 py-3">
              <TextInput
                placeholder="Enter subject"
                className="text-gray-700"
                value={subject}
                onChangeText={setSubject}
              />
            </View>
          </View>
          
          <View className="mb-4">
            <Text className="text-gray-700 mb-2 font-medium">Message</Text>
            <View className="bg-gray-50 rounded-xl px-4 py-3">
              <TextInput
                placeholder="Enter your message"
                multiline
                numberOfLines={4}
                className="text-gray-700 h-24"
                textAlignVertical="top"
                value={message}
                onChangeText={setMessage}
              />
            </View>
          </View>
          
          <TouchableOpacity
            className="bg-teal-600 py-4 rounded-xl"
            onPress={handleSubmit}
          >
            <Text className="text-center text-white font-semibold">Send Message</Text>
          </TouchableOpacity>
        </View>

        {/* Emergency Contact */}
        <View className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-5 mb-6">
          <Text className="text-white font-bold text-lg mb-2">Emergency Contact</Text>
          <Text className="text-red-100 mb-4">
            For immediate medical assistance, please call our emergency helpline
          </Text>
          <View className="flex-row items-center">
            <Phone size={18} color="white" />
            <Text className="text-white font-bold text-lg ml-2">+91 9876543211</Text>
          </View>
          <Text className="text-red-100 text-sm mt-1">Available 24/7</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}