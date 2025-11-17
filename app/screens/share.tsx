import { useRouter } from "expo-router";
import { Share2, X } from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ShareApp() {
  const router = useRouter();

  const shareOptions = [
    {
      id: 1,
      name: "WhatsApp",
      icon: "💬",
      color: "#25D366"
    },
    {
      id: 2,
      name: "Facebook",
      icon: "👍",
      color: "#1877F2"
    },
    {
      id: 3,
      name: "Twitter",
      icon: "🐦",
      color: "#1DA1F2"
    },
    {
      id: 4,
      name: "Instagram",
      icon: "📷",
      color: "#E1306C"
    },
    {
      id: 5,
      name: "Email",
      icon: "✉️",
      color: "#EA4335"
    },
    {
      id: 6,
      name: "SMS",
      icon: "📱",
      color: "#34B7F1"
    }
  ];

  const handleShare = (platform) => {
    console.log(`Sharing to ${platform}`);
    alert(`Share Aarogyam via ${platform}`);
  };

  const handleCopyLink = () => {
    console.log("Copy link to clipboard");
    alert("Link copied to clipboard!");
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Share Aarogyam</Text>
            <Text className="text-gray-500">Spread the word about our app</Text>
          </View>
          <TouchableOpacity 
            className="bg-white p-3 rounded-full shadow-sm"
            onPress={() => router.back()}
          >
            <X size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Share Message */}
        <View className="bg-white rounded-2xl p-5 mb-6 shadow-sm">
          <Text className="text-lg font-bold text-gray-900 mb-2">Share with Friends</Text>
          <Text className="text-gray-600 mb-4">
            Help your friends and family discover Aarogyam Healthcare. Share the app and let them experience quality healthcare services.
          </Text>
          
          <View className="bg-teal-50 p-4 rounded-xl">
            <Text className="text-teal-800 font-medium">
              "I've been using Aarogyam for my healthcare needs and it's been a game-changer! 
              Easy appointments, great doctors, and all my health records in one place."
            </Text>
            <Text className="text-teal-700 mt-2">- John Doe</Text>
          </View>
        </View>

        {/* Share Options */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">Share via</Text>
          
          <View className="flex-row flex-wrap justify-between">
            {shareOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                className="bg-white rounded-2xl p-4 mb-4 items-center w-[30%]"
                onPress={() => handleShare(option.name)}
              >
                <View 
                  className="w-16 h-16 rounded-full items-center justify-center mb-2"
                  style={{ backgroundColor: `${option.color}20` }}
                >
                  <Text className="text-2xl">{option.icon}</Text>
                </View>
                <Text className="text-gray-700 text-center">{option.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Copy Link */}
        <View className="bg-white rounded-2xl p-5 mb-6 shadow-sm">
          <Text className="text-lg font-bold text-gray-900 mb-3">Or share the link</Text>
          <View className="flex-row bg-gray-50 rounded-xl p-4 mb-4">
            <Text className="text-gray-700 flex-1">https://aarogyam.health/app</Text>
            <TouchableOpacity onPress={handleCopyLink}>
              <Text className="text-teal-600 font-medium">Copy</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity 
            className="flex-row items-center justify-center bg-teal-600 py-4 rounded-xl"
            onPress={handleCopyLink}
          >
            <Share2 size={20} color="white" className="mr-2" />
            <Text className="text-white font-semibold">Copy Link</Text>
          </TouchableOpacity>
        </View>

        {/* Benefits of Sharing */}
        <View className="bg-white rounded-2xl p-5 mb-6 shadow-sm">
          <Text className="text-lg font-bold text-gray-900 mb-3">Why Share Aarogyam?</Text>
          
          <View className="mb-3">
            <Text className="font-medium text-gray-900 mb-1">1. Help Loved Ones</Text>
            <Text className="text-gray-600">Make it easier for family and friends to access quality healthcare.</Text>
          </View>
          
          <View className="mb-3">
            <Text className="font-medium text-gray-900 mb-1">2. Earn Rewards</Text>
            <Text className="text-gray-600">Get referral benefits when your friends sign up using your link.</Text>
          </View>
          
          <View>
            <Text className="font-medium text-gray-900 mb-1">3. Support Our Mission</Text>
            <Text className="text-gray-600">Help us reach more people and improve healthcare accessibility.</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}