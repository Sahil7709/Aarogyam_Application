import { useRouter } from "expo-router";
import { Plus, Search, X } from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Medicines() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const prescriptions = [
    {
      id: 1,
      doctor: "Dr. Priya Sharma",
      date: "Nov 10, 2025",
      medicines: [
        { name: "Atorvastatin", dosage: "10mg", frequency: "Once daily", duration: "30 days" },
        { name: "Metformin", dosage: "500mg", frequency: "Twice daily", duration: "30 days" }
      ]
    },
    {
      id: 2,
      doctor: "Dr. Rajesh Kumar",
      date: "Oct 28, 2025",
      medicines: [
        { name: "Levothyroxine", dosage: "50mcg", frequency: "Once daily", duration: "Ongoing" },
        { name: "Aspirin", dosage: "75mg", frequency: "Once daily", duration: "Ongoing" }
      ]
    }
  ];

  const frequentlyOrdered = [
    { id: 1, name: "Paracetamol", price: 25, dosage: "500mg", packSize: "15 tablets" },
    { id: 2, name: "Ibuprofen", price: 45, dosage: "400mg", packSize: "10 tablets" },
    { id: 3, name: "Vitamin C", price: 120, dosage: "500mg", packSize: "20 tablets" },
    { id: 4, name: "Multivitamin", price: 350, dosage: "1 tablet", packSize: "30 tablets" }
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Medicines</Text>
            <Text className="text-gray-500">Order prescriptions and medicines</Text>
          </View>
          <TouchableOpacity 
            className="bg-white p-3 rounded-full shadow-sm"
            onPress={() => router.back()}
          >
            <X size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View className="flex-row items-center bg-white rounded-xl px-4 py-3 mb-4 shadow-sm">
          <Search size={20} color="#9ca3af" />
          <TextInput
            placeholder="Search medicines..."
            placeholderTextColor="#9ca3af"
            className="ml-3 flex-1 text-gray-700"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Upload Prescription */}
        <TouchableOpacity className="bg-white rounded-2xl p-5 mb-6 shadow-sm border-2 border-dashed border-teal-300">
          <View className="items-center">
            <View className="bg-teal-100 w-16 h-16 rounded-full items-center justify-center mb-3">
              <Plus size={28} color="#0d9488" />
            </View>
            <Text className="text-lg font-bold text-gray-900 mb-1">Upload Prescription</Text>
            <Text className="text-gray-500 text-center mb-3">
              Upload a photo of your prescription to order medicines
            </Text>
            <View className="bg-teal-500 px-4 py-2 rounded-full">
              <Text className="text-white font-semibold">Upload</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Recent Prescriptions */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-gray-900">Recent Prescriptions</Text>
            <TouchableOpacity>
              <Text className="text-teal-500">View All</Text>
            </TouchableOpacity>
          </View>
          
          {prescriptions.map((prescription) => (
            <TouchableOpacity 
              key={prescription.id}
              className="bg-white rounded-2xl p-4 mb-3 shadow-sm"
            >
              <View className="flex-row justify-between items-center mb-3">
                <Text className="font-bold text-gray-900">{prescription.doctor}</Text>
                <Text className="text-gray-500 text-sm">{prescription.date}</Text>
              </View>
              
              <View className="mb-3">
                {prescription.medicines.map((med, index) => (
                  <View key={index} className="flex-row justify-between py-2 border-b border-gray-100">
                    <Text className="text-gray-700">{med.name}</Text>
                    <Text className="text-gray-500 text-sm">{med.dosage}</Text>
                  </View>
                ))}
              </View>
              
              <TouchableOpacity className="bg-teal-100 py-2 rounded-lg">
                <Text className="text-teal-700 text-center font-medium">Order Medicines</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        {/* Frequently Ordered */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">Frequently Ordered</Text>
          
          <View className="flex-row flex-wrap justify-between">
            {frequentlyOrdered.map((medicine) => (
              <TouchableOpacity 
                key={medicine.id}
                className="bg-white rounded-2xl p-4 mb-3 w-[48%]"
              >
                <Text className="font-bold text-gray-900 mb-1">{medicine.name}</Text>
                <Text className="text-gray-500 text-sm mb-2">{medicine.dosage}</Text>
                <Text className="text-gray-500 text-xs mb-3">{medicine.packSize}</Text>
                <View className="flex-row justify-between items-center">
                  <Text className="text-teal-600 font-bold">₹{medicine.price}</Text>
                  <TouchableOpacity className="bg-teal-100 p-1 rounded-full">
                    <Plus size={16} color="#0d9488" />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* View Cart */}
        <TouchableOpacity className="bg-teal-600 py-4 rounded-2xl mb-6 flex-row items-center justify-center">
          <Text className="text-white font-bold text-lg mr-2">View Cart</Text>
          <View className="bg-white w-6 h-6 rounded-full items-center justify-center">
            <Text className="text-teal-600 font-bold text-sm">2</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}