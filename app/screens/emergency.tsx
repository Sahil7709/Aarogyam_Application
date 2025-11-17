import { useRouter } from "expo-router";
import { Phone, X } from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EmergencyContacts() {
  const router = useRouter();

  const emergencyContacts = [
    {
      id: 1,
      name: "Ambulance Services",
      number: "102",
      description: "Government ambulance service",
      type: "emergency"
    },
    {
      id: 2,
      name: "Emergency Medical Services",
      number: "+91 9876543211",
      description: "24/7 emergency medical assistance",
      type: "emergency"
    },
    {
      id: 3,
      name: "Poison Control",
      number: "1066",
      description: "National Poison Information Center",
      type: "emergency"
    },
    {
      id: 4,
      name: "Aarogyam Emergency Hotline",
      number: "+91 9876543212",
      description: "Immediate medical consultation",
      type: "medical"
    }
  ];

  const importantNumbers = [
    {
      id: 1,
      name: "Blood Bank",
      number: "+91 9876543213",
      description: "24/7 blood bank services"
    },
    {
      id: 2,
      name: "Mental Health Helpline",
      number: "1800-599-0019",
      description: "Counselling and support"
    },
    {
      id: 3,
      name: "Child Helpline",
      number: "1098",
      description: "Emergency help for children"
    },
    {
      id: 4,
      name: "Women Helpline",
      number: "1091",
      description: "Emergency assistance for women"
    }
  ];

  const callNumber = (number) => {
    // In a real app, this would initiate a phone call
    console.log("Calling:", number);
    alert(`Would you like to call ${number}?`);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Emergency Contacts</Text>
            <Text className="text-gray-500">Immediate help when you need it</Text>
          </View>
          <TouchableOpacity 
            className="bg-white p-3 rounded-full shadow-sm"
            onPress={() => router.back()}
          >
            <X size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Emergency Banner */}
        <View className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-5 mb-6">
          <Text className="text-white font-bold text-lg mb-2">Medical Emergency?</Text>
          <Text className="text-red-100 mb-4">
            If this is a life-threatening emergency, call 102 (Ambulance) immediately
          </Text>
          <TouchableOpacity 
            className="bg-white py-3 rounded-xl flex-row items-center justify-center"
            onPress={() => callNumber("102")}
          >
            <Phone size={20} color="#dc2626" className="mr-2" />
            <Text className="text-red-600 font-bold">Call 102 Now</Text>
          </TouchableOpacity>
        </View>

        {/* Emergency Contacts */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">Emergency Services</Text>
          
          {emergencyContacts.map((contact) => (
            <TouchableOpacity 
              key={contact.id}
              className="bg-white rounded-2xl p-4 mb-3 flex-row items-center shadow-sm"
              onPress={() => callNumber(contact.number)}
            >
              <View className="bg-red-100 w-12 h-12 rounded-full items-center justify-center mr-3">
                <Phone size={20} color="#dc2626" />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-gray-900">{contact.name}</Text>
                <Text className="text-gray-500">{contact.description}</Text>
              </View>
              <View className="items-end">
                <Text className="text-red-600 font-bold">{contact.number}</Text>
                <Text className="text-red-500 text-xs mt-1">Tap to call</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Important Numbers */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">Important Numbers</Text>
          
          {importantNumbers.map((contact) => (
            <TouchableOpacity 
              key={contact.id}
              className="bg-white rounded-2xl p-4 mb-3 flex-row items-center shadow-sm"
              onPress={() => callNumber(contact.number)}
            >
              <View className="bg-teal-100 w-12 h-12 rounded-full items-center justify-center mr-3">
                <Phone size={20} color="#0d9488" />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-gray-900">{contact.name}</Text>
                <Text className="text-gray-500">{contact.description}</Text>
              </View>
              <View className="items-end">
                <Text className="text-teal-600 font-bold">{contact.number}</Text>
                <Text className="text-teal-500 text-xs mt-1">Tap to call</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Safety Tips */}
        <View className="bg-white rounded-2xl p-5 mb-6 shadow-sm">
          <Text className="text-lg font-bold text-gray-900 mb-3">Emergency Preparedness Tips</Text>
          
          <View className="mb-3">
            <Text className="font-medium text-gray-900 mb-1">1. Keep Important Numbers Handy</Text>
            <Text className="text-gray-600">Save these numbers in your phone and keep a written copy at home.</Text>
          </View>
          
          <View className="mb-3">
            <Text className="font-medium text-gray-900 mb-1">2. Know Your Medical History</Text>
            <Text className="text-gray-600">Keep a card with your blood type, allergies, and current medications.</Text>
          </View>
          
          <View>
            <Text className="font-medium text-gray-900 mb-1">3. Stay Calm in Emergencies</Text>
            <Text className="text-gray-600">Speak clearly and provide your exact location when calling for help.</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}