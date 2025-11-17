import { useRouter } from "expo-router";
import { Star, X } from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RateUs() {
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = () => {
    if (rating === 0) {
      alert("Please select a rating");
      return;
    }
    
    console.log("Rating submitted:", { rating, feedback });
    alert("Thank you for your feedback!");
    
    // Reset form
    setRating(0);
    setHoverRating(0);
    setFeedback("");
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Rate Us</Text>
            <Text className="text-gray-500">Help us improve your experience</Text>
          </View>
          <TouchableOpacity 
            className="bg-white p-3 rounded-full shadow-sm"
            onPress={() => router.back()}
          >
            <X size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Rating Card */}
        <View className="bg-white rounded-2xl p-6 mb-6 shadow-sm items-center">
          <Text className="text-2xl font-bold text-gray-900 mb-2">How was your experience?</Text>
          <Text className="text-gray-600 mb-6 text-center">
            We'd love to know how we're doing and how we can improve
          </Text>
          
          {/* Star Rating */}
          <View className="flex-row mb-6">
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity
                key={star}
                onPress={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="mx-1"
              >
                <Star
                  size={40}
                  color={star <= (hoverRating || rating) ? "#fbbf24" : "#d1d5db"}
                  fill={star <= (hoverRating || rating) ? "#fbbf24" : "none"}
                />
              </TouchableOpacity>
            ))}
          </View>
          
          {/* Rating Labels */}
          <View className="flex-row justify-between w-full mb-8">
            <Text className="text-gray-500 text-sm">Poor</Text>
            <Text className="text-gray-500 text-sm">Average</Text>
            <Text className="text-gray-500 text-sm">Excellent</Text>
          </View>
          
          {/* Feedback */}
          <View className="w-full mb-6">
            <Text className="text-gray-700 mb-2 font-medium">Tell us more (optional)</Text>
            <View className="bg-gray-50 rounded-xl px-4 py-3">
              <TextInput
                placeholder="Share your experience with us..."
                multiline
                numberOfLines={4}
                className="text-gray-700 h-24"
                textAlignVertical="top"
                value={feedback}
                onChangeText={setFeedback}
              />
            </View>
          </View>
          
          {/* Submit Button */}
          <TouchableOpacity
            className="bg-teal-600 py-4 rounded-xl w-full"
            onPress={handleSubmit}
          >
            <Text className="text-center text-white font-semibold">Submit Rating</Text>
          </TouchableOpacity>
        </View>

        {/* Why Rate Us */}
        <View className="bg-white rounded-2xl p-5 mb-6 shadow-sm">
          <Text className="text-lg font-bold text-gray-900 mb-3">Why Your Feedback Matters</Text>
          
          <View className="mb-3">
            <Text className="font-medium text-gray-900 mb-1">1. Improves Our Service</Text>
            <Text className="text-gray-600">Your feedback helps us identify areas for improvement and enhance our services.</Text>
          </View>
          
          <View className="mb-3">
            <Text className="font-medium text-gray-900 mb-1">2. Helps Other Users</Text>
            <Text className="text-gray-600">Your honest reviews help other users make informed decisions about our services.</Text>
          </View>
          
          <View>
            <Text className="font-medium text-gray-900 mb-1">3. Encourages Our Team</Text>
            <Text className="text-gray-600">Positive feedback motivates our team to continue providing excellent healthcare services.</Text>
          </View>
        </View>

        {/* App Store Links */}
        <View className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl p-5 mb-6">
          <Text className="text-white font-bold text-lg mb-2">Love Aarogyam?</Text>
          <Text className="text-teal-100 mb-4">
            Share your experience by rating us on the app store
          </Text>
          <View className="flex-row justify-between">
            <TouchableOpacity className="bg-white py-3 px-6 rounded-xl">
              <Text className="text-teal-600 font-semibold">Google Play</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-white py-3 px-6 rounded-xl">
              <Text className="text-teal-600 font-semibold">App Store</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}