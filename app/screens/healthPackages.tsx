import { useRouter } from "expo-router";
import { Check, X } from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HealthPackages() {
  const router = useRouter();
  const [selectedPackage, setSelectedPackage] = useState(null);

  const healthPackages = [
    {
      id: 1,
      name: "Basic Health Checkup",
      price: 1500,
      originalPrice: 2000,
      description: "Essential health tests for routine checkups",
      features: [
        "Complete Blood Count",
        "Blood Sugar (Fasting & PP)",
        "Lipid Profile",
        "Liver Function Test",
        "Kidney Function Test",
        "Urine Routine",
        "ECG",
        "Doctor Consultation"
      ],
      popular: false
    },
    {
      id: 2,
      name: "Comprehensive Health Checkup",
      price: 2999,
      originalPrice: 3999,
      description: "Complete health assessment with advanced tests",
      features: [
        "All Basic Package Tests",
        "Thyroid Function Test",
        "Vitamin D & B12",
        "Iron Studies",
        "Uric Acid",
        "Chest X-Ray",
        "Ultrasound Abdomen",
        "Stress Test",
        "Dietician Consultation"
      ],
      popular: true
    },
    {
      id: 3,
      name: "Senior Citizen Package",
      price: 3999,
      originalPrice: 5000,
      description: "Specialized tests for individuals above 50 years",
      features: [
        "All Comprehensive Tests",
        "Bone Density Scan",
        "Carotid Doppler",
        "Tumor Markers",
        "Hormonal Profile",
        "Ophthalmology Checkup",
        "Dental Checkup",
        "Physiotherapy Session"
      ],
      popular: false
    }
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Health Packages</Text>
            <Text className="text-gray-500">Choose the right package for your needs</Text>
          </View>
          <TouchableOpacity 
            className="bg-white p-3 rounded-full shadow-sm"
            onPress={() => router.back()}
          >
            <X size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Packages */}
        <View className="mb-6">
          {healthPackages.map((pkg) => (
            <View 
              key={pkg.id} 
              className={`bg-white rounded-2xl p-5 mb-4 shadow-sm border-2 ${
                selectedPackage === pkg.id ? "border-teal-500" : "border-transparent"
              }`}
            >
              {pkg.popular && (
                <View className="bg-teal-500 self-start px-3 py-1 rounded-full mb-3">
                  <Text className="text-white text-xs font-bold">MOST POPULAR</Text>
                </View>
              )}
              
              <View className="flex-row justify-between items-start mb-3">
                <View>
                  <Text className="text-xl font-bold text-gray-900">{pkg.name}</Text>
                  <Text className="text-gray-500 mt-1">{pkg.description}</Text>
                </View>
                <View className="items-end">
                  <Text className="text-2xl font-bold text-teal-600">₹{pkg.price}</Text>
                  <Text className="text-gray-400 line-through">₹{pkg.originalPrice}</Text>
                  <Text className="text-green-500 text-sm font-medium">
                    Save ₹{pkg.originalPrice - pkg.price}
                  </Text>
                </View>
              </View>
              
              <Text className="font-medium text-gray-900 mb-3">Includes:</Text>
              <View className="mb-4">
                {pkg.features.map((feature, index) => (
                  <View key={index} className="flex-row items-center mb-2">
                    <Check size={16} color="#10b981" className="mr-2" />
                    <Text className="text-gray-700">{feature}</Text>
                  </View>
                ))}
              </View>
              
              <TouchableOpacity
                className={`py-3 rounded-xl ${
                  selectedPackage === pkg.id 
                    ? "bg-teal-600" 
                    : "bg-teal-100 border border-teal-200"
                }`}
                onPress={() => setSelectedPackage(pkg.id)}
              >
                <Text 
                  className={`text-center font-semibold ${
                    selectedPackage === pkg.id ? "text-white" : "text-teal-700"
                  }`}
                >
                  {selectedPackage === pkg.id ? "Selected" : "Select Package"}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Book Button */}
        {selectedPackage && (
          <TouchableOpacity className="bg-teal-600 py-4 rounded-2xl mb-6">
            <Text className="text-center text-white font-bold text-lg">
              Book Selected Package
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}