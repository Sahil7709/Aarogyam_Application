import React from "react";
import {
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  Apple,
  ArrowRight,
  Brain,
  Dna,
  Droplet,
  Heart,
  Users,
} from "lucide-react-native";
import { useRouter } from "expo-router";

export default function Service() {
  const services = [
    {
      title: "Precision Medicine",
      subtitle: "Personalized Health Protocol",
      icon: Users,
      iconColor: "#1E40AF",
      gradient: ["#3B82F6", "#1E40AF"],
      description:
        "AI-powered diagnostics & predictive health insights tailored to your biology.",
    },
    {
      title: "Andrology & Sexual Wellness",
      subtitle: "Men’s Health Optimization",
      icon: Dna,
      iconColor: "#059669",
      gradient: ["#10B981", "#059669"],
      description:
        "Hormone optimization, sexual health, fertility & vitality restoration.",
    },
    {
      title: "Nutrition Service",
      subtitle: "Healthy Eating, Balanced Living",
      icon: Apple,
      iconColor: "#EA580C",
      gradient: ["#F97316", "#EA580C"],
      description:
        "Personalized nutrition plans based on genetics, blood markers & lifestyle.",
    },
    {
      title: "IV Therapy",
      subtitle: "Hydration • Energy • Recovery",
      icon: Droplet,
      iconColor: "#0891B2",
      gradient: ["#06B6D4", "#0891B2"],
      description:
        "Custom IV drips for immunity, detox, performance & rapid recovery.",
    },
    {
      title: "Mental Health Matters",
      subtitle: "Growth Mindset • Clarity • Focus",
      icon: Brain,
      iconColor: "#7C3AED",
      gradient: ["#8B5CF6", "#7C3AED"],
      description:
        "Cognitive enhancement, stress resilience & emotional well-being coaching.",
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1">

        {/* HEADER */}
        <View className="relative h-80">
          <ImageBackground
            source={require("../../assets/images/AI-healthcare.png")}
            resizeMode="cover"
            className="w-full h-80 justify-center items-center"
            imageStyle={{ opacity: 0.8 }}
          >
            <View className="flex-1 bg-black/60 justify-center items-center px-6">
              <Text className="text-white text-4xl font-bold text-center mb-4">
                Our Services & Solutions
              </Text>

              <Text className="text-white text-lg text-center opacity-90">
                Hyper-personalized, anticipatory health strategies powered by AI.
              </Text>
            </View>
          </ImageBackground>
        </View>

        {/* SERVICES GRID */}
        <View className="px-6 py-12 -mt-10">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <View key={index} className="mb-10">
                <View className="rounded-3xl overflow-hidden shadow-xl bg-white">
                  <View className="p-8 items-center">

                    {/* ICON */}
                    <View className="p-6 rounded-full bg-white shadow-md mb-4">
                      <Icon size={52} color={service.iconColor} />
                    </View>

                    <Text className="text-3xl font-bold text-center mb-2 text-gray-800">
                      {service.title}
                    </Text>

                    <Text className="text-gray-700 text-lg font-medium text-center mb-3">
                      {service.subtitle}
                    </Text>

                    <Text className="text-gray-600 text-center leading-relaxed px-4">
                      {service.description}
                    </Text>

                    {/* CTA */}
                    {/* <View className="flex-row justify-center items-center mt-6">
                      <Text
                        className="text-gray-700 font-semibold text-lg mr-2"
                        style={{ color: service.iconColor }}
                      >
                        Explore Program
                      </Text>
                      <ArrowRight size={22} color="#555" />
                    </View> */}
                  </View>

                  {/* GRADIENT STRIP */}
                  <LinearGradient
                    colors={service.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={{ height: 6 }}
                  />
                </View>
              </View>
            );
          })}
        </View>

        {/* CTA BOTTOM SECTION */}
        <LinearGradient colors={["#EA580C", "#DC2626"]} className="px-6 py-16">
          <View className="items-center">
            <Heart size={70} color="white" className="mb-6" />

            <Text className="text-white text-4xl font-bold text-center mb-4">
              Ready to Transform Your Health?
            </Text>

            <Text className="text-white/90 text-lg text-center mb-8 px-4">
              Take the first step toward peak performance and longevity.
            </Text>

            <TouchableOpacity
              onPress={() => router.push("/screens/appointment")}
              className="bg-white px-10 py-5 rounded-full shadow-2xl"
            >
              <Text className="text-red-600 font-bold text-xl">
                Book Your Consultation
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

      </ScrollView>
    </SafeAreaView>
  );
}
