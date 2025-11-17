import { useRouter } from "expo-router";
import { Calendar, ChevronRight, Search, X } from "lucide-react-native";
import React, { useState } from "react";
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HealthBlog() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const blogPosts = [
    {
      id: 1,
      title: "10 Superfoods to Boost Your Immune System",
      excerpt: "Discover the top 10 nutrient-rich foods that can help strengthen your body's natural defenses against illness.",
      author: "Dr. Priya Sharma",
      date: "Nov 15, 2025",
      readTime: "5 min read",
      category: "Nutrition",
      image: require("../../assets/images/doctor.jpg")
    },
    {
      id: 2,
      title: "Understanding Blood Pressure: What the Numbers Mean",
      excerpt: "Learn how to interpret your blood pressure readings and what steps you can take to maintain healthy levels.",
      author: "Dr. Rajesh Kumar",
      date: "Nov 10, 2025",
      readTime: "7 min read",
      category: "Cardiology",
      image: require("../../assets/images/Manoj_Agarwal.jpg")
    },
    {
      id: 3,
      title: "The Importance of Regular Health Checkups",
      excerpt: "Why routine medical examinations are crucial for early detection and prevention of health issues.",
      author: "Dr. Meera Patel",
      date: "Nov 5, 2025",
      readTime: "6 min read",
      category: "Preventive Care",
      image: require("../../assets/images/Swati_Singh.jpg")
    },
    {
      id: 4,
      title: "Managing Stress in the Digital Age",
      excerpt: "Effective techniques to reduce stress and maintain mental well-being in our hyperconnected world.",
      author: "Dr. Arjun Singh",
      date: "Oct 30, 2025",
      readTime: "8 min read",
      category: "Mental Health",
      image: require("../../assets/images/Haider_Ali.png")
    },
    {
      id: 5,
      title: "Exercise Guidelines for Different Age Groups",
      excerpt: "Tailored fitness recommendations for children, adults, and seniors to maintain optimal health.",
      author: "Dr. Nisha Patel",
      date: "Oct 25, 2025",
      readTime: "6 min read",
      category: "Fitness",
      image: require("../../assets/images/Varsha_Agarwal.jpg")
    }
  ];

  const categories = ["All", "Nutrition", "Cardiology", "Preventive Care", "Mental Health", "Fitness"];

  const filteredPosts = blogPosts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Health Blog</Text>
            <Text className="text-gray-500">Expert health insights and tips</Text>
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
            placeholder="Search articles..."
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
          className="mb-6"
        >
          {categories.map((category, index) => (
            <TouchableOpacity
              key={index}
              className="px-4 py-2 bg-white rounded-full mr-2 border border-gray-200"
            >
              <Text className="text-gray-700">{category}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Blog Posts */}
        <View className="mb-6">
          {filteredPosts.map((post) => (
            <TouchableOpacity 
              key={post.id}
              className="bg-white rounded-2xl mb-4 shadow-sm overflow-hidden"
            >
              <Image 
                source={post.image}
                className="w-full h-48"
                resizeMode="cover"
              />
              <View className="p-4">
                <View className="flex-row justify-between items-center mb-2">
                  <Text className="text-teal-600 text-sm font-medium">{post.category}</Text>
                  <Text className="text-gray-500 text-sm">{post.readTime}</Text>
                </View>
                <Text className="text-xl font-bold text-gray-900 mb-2">{post.title}</Text>
                <Text className="text-gray-600 mb-3">{post.excerpt}</Text>
                <View className="flex-row justify-between items-center">
                  <Text className="text-gray-500 text-sm">{post.author}</Text>
                  <View className="flex-row items-center">
                    <Calendar size={14} color="#9ca3af" />
                    <Text className="text-gray-500 text-sm ml-1">{post.date}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Load More */}
        <TouchableOpacity className="bg-white py-4 rounded-2xl mb-6 flex-row items-center justify-center border border-gray-200">
          <Text className="text-gray-700 font-semibold mr-2">Load More Articles</Text>
          <ChevronRight size={20} color="#6b7280" />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}