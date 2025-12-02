import React from "react";
import { View, Text, ScrollView, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Detailed() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ------------------ DIAGNOSTICS SECTION ------------------ */}
        <View>
          <Image
            source={{
              uri: "https://images.pexels.com/photos/8460048/pexels-photo-8460048.jpeg",
            }}
            className="w-full h-64"
            resizeMode="cover"
          />

          <View className="bg-[#0b2f2f] px-6 py-8">
            <Text className="text-white text-3xl font-bold mb-3">
              Diagnostics
            </Text>

            <Text className="text-gray-200 leading-6 mb-4">
              No assumptions. No broad strokes. We use state-of-the-art diagnostics and
              sophisticated analytics to provide precise insights tailored to your body
              and biology.
            </Text>

            <View className="flex-row flex-wrap">
              {[
                "Advanced blood tests",
                "Hormonal tests",
                "Sexual tests",
                "Immunogenetics",
                "Cancer Biomarkers",
                "Gut Metabolomics",
                "Coronary calcium score",
                "DEXA Scan",
                "Ultrasound",
                "Fibro Scan for Liver",
                "Mammography",
                "2D Echo/ECG",
                "Sleep Study",
              ].map((item, index) => (
                <Text key={index} className="text-gray-300 w-1/2 mb-2">
                  • {item}
                </Text>
              ))}
            </View>
          </View>
        </View>

        {/* ------------------ PERSONALIZED CARE ------------------ */}
        <View className="bg-[#0f3f33] px-6 py-10">
          <Text className="text-white text-3xl font-bold mb-4">
            Personalized Care
          </Text>

          <Text className="text-gray-200 leading-6 mb-4">
            Human physiology exhibits significant variability driven by genetics,
            epigenetics, lifestyle, environmental exposure, and behavior.
            Recognizing this complexity, we design highly individualized protocols
            integrating biological markers, lifestyle dynamics, and personal goals.
          </Text>

          <Text className="text-gray-200 leading-6">
            This precision-based approach enhances resilience, metabolic efficiency,
            and overall vitality — enabling long-term adaptation and optimized well-being.
          </Text>
        </View>

        <Image
          source={{
            uri: "https://images.pexels.com/photos/6129681/pexels-photo-6129681.jpeg",
          }}
          className="w-full h-60"
          resizeMode="cover"
        />

        {/* ------------------ PREDICTIVE INTERVENTION ------------------ */}
        <View className="px-6 py-12 bg-gradient-to-b from-blue-400 via-teal-300 to-purple-400">
          <Text className="text-white text-3xl font-bold mb-4">
            Predictive Intervention
          </Text>

          <Text className="text-white leading-6">
            Your health story begins long before symptoms appear. By decoding the
            details within your molecular, genetic, and lifestyle data, we uncover
            risks that would otherwise remain hidden.
          </Text>

          <Text className="text-white leading-6 mt-4">
            Every detail of your health data is interpreted and converted into
            predictive strategies tailored to you. Combining advanced AI with expert
            clinical oversight, we turn complex information into actionable guidance —
            helping you take the right steps, at the right time, to sustain your health.
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}