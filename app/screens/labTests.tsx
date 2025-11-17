import { useRouter } from "expo-router";
import { ChevronRight, Search, X } from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LabTests() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Blood", "Urine", "Imaging", "Specialized"];

  const labTests = [
    {
      id: 1,
      name: "Complete Blood Count (CBC)",
      category: "Blood",
      price: 300,
      preparation: "No fasting required",
      reportTime: "Same day"
    },
    {
      id: 2,
      name: "Blood Sugar (Fasting)",
      category: "Blood",
      price: 150,
      preparation: "8 hours fasting required",
      reportTime: "Same day"
    },
    {
      id: 3,
      name: "Lipid Profile",
      category: "Blood",
      price: 400,
      preparation: "12 hours fasting required",
      reportTime: "1-2 days"
    },
    {
      id: 4,
      name: "Urine Routine & Microscopy",
      category: "Urine",
      price: 200,
      preparation: "No special preparation",
      reportTime: "Same day"
    },
    {
      id: 5,
      name: "Chest X-Ray",
      category: "Imaging",
      price: 450,
      preparation: "No special preparation",
      reportTime: "Same day"
    },
    {
      id: 6,
      name: "Ultrasound Abdomen",
      category: "Imaging",
      price: 800,
      preparation: "8 hours fasting required",
      reportTime: "Same day"
    },
    {
      id: 7,
      name: "Thyroid Function Test",
      category: "Blood",
      price: 600,
      preparation: "No fasting required",
      reportTime: "1-2 days"
    },
    {
      id: 8,
      name: "Vitamin D",
      category: "Blood",
      price: 700,
      preparation: "No special preparation",
      reportTime: "2-3 days"
    }
  ];

  const filteredTests = labTests.filter(test => {
    const matchesSearch = test.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || test.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Lab Tests</Text>
            <Text className="text-gray-500">Book individual tests or panels</Text>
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
            placeholder="Search tests..."
            placeholderTextColor="#9ca3af"
            className="ml-3 flex-1 text-gray-700"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Categories */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          className="mb-4"
        >
          {categories.map((category, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full mr-2 ${
                selectedCategory === category 
                  ? "bg-teal-500" 
                  : "bg-white border border-gray-200"
              }`}
            >
              <Text 
                className={`${
                  selectedCategory === category 
                    ? "text-white" 
                    : "text-gray-700"
                }`}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Tests List */}
        <View className="mb-6">
          <Text className="text-gray-500 mb-3">
            {filteredTests.length} {filteredTests.length === 1 ? "test" : "tests"} found
          </Text>
          
          {filteredTests.map((test) => (
            <TouchableOpacity 
              key={test.id}
              className="bg-white rounded-2xl p-4 mb-3 flex-row items-center shadow-sm"
            >
              <View className="flex-1">
                <Text className="font-semibold text-gray-900">{test.name}</Text>
                <View className="flex-row mt-1">
                  <Text className="text-gray-500 text-sm">₹{test.price}</Text>
                  <Text className="text-gray-400 text-sm mx-2">•</Text>
                  <Text className="text-gray-500 text-sm">{test.reportTime}</Text>
                </View>
                <Text className="text-gray-500 text-sm mt-1">{test.preparation}</Text>
              </View>
              
              <View className="items-end">
                <TouchableOpacity className="bg-teal-100 px-3 py-1 rounded-full mb-2">
                  <Text className="text-teal-700 text-xs font-medium">Add</Text>
                </TouchableOpacity>
                <ChevronRight size={20} color="#9ca3af" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Cart Summary */}
        <View className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-lg font-bold text-gray-900">Cart Summary</Text>
            <TouchableOpacity>
              <Text className="text-teal-500">View Cart</Text>
            </TouchableOpacity>
          </View>
          
          <View className="flex-row justify-between mb-2">
            <Text className="text-gray-500">2 tests selected</Text>
            <Text className="text-gray-900 font-medium">₹1,250</Text>
          </View>
          
          <View className="flex-row justify-between mb-3">
            <Text className="text-gray-500">Discount</Text>
            <Text className="text-green-500 font-medium">-₹150</Text>
          </View>
          
          <View className="h-px bg-gray-200 my-2" />
          
          <View className="flex-row justify-between mb-4">
            <Text className="text-gray-900 font-bold">Total</Text>
            <Text className="text-gray-900 font-bold">₹1,100</Text>
          </View>
          
          <TouchableOpacity className="bg-teal-600 py-3 rounded-xl">
            <Text className="text-center text-white font-semibold">Proceed to Book</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}