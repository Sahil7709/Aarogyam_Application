import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Activity,
  User,
  Heart,
  Target,
  BarChart3,
  ArrowLeft,
  ArrowRight,
  TrendingUp,
} from "lucide-react-native";
import { useRouter } from "expo-router";

export default function BiologicalAssessment() {
  const router = useRouter();

  const steps = [
    { id: "demographics", title: "Basic Information", subtitle: "Let's start with the basics", description: "This helps us calibrate our assessment to your demographic profile.", icon: "User" },
    { id: "lifestyle", title: "Lifestyle Factors", subtitle: "Tell us about your daily habits", description: "Your lifestyle choices have a profound impact on biological aging.", icon: "Heart" },
    { id: "goals", title: "Health Goals", subtitle: "What are your longevity objectives?", description: "Understanding your goals helps us personalize your results.", icon: "Target" },
    { id: "results", title: "Your Results", subtitle: "Your Biological Age Analysis", description: "Based on your responses, here's your personalized assessment.", icon: "BarChart3" },
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [form, setForm] = useState({ age: "", gender: "", lifestyle: "", goals: "" });

  const IconFor = ({ name, size = 36 }: { name: string; size?: number }) => {
    const props = { size, color: "#3D6B41" };
    switch (name) {
      case "User": return <User {...props} />;
      case "Heart": return <Heart {...props} />;
      case "Target": return <Target {...props} />;
      case "BarChart3": return <BarChart3 {...props} />;
      default: return <Activity {...props} />;
    }
  };

  // Result calculation (simple deterministic-like)
  const chronologicalAge = Number(form.age) || 30;
  const biologicalAge = chronologicalAge - 3;
  const improvement = 15;

  const nextDisabled =
    (currentStep === 0 && (!form.age || !form.gender)) ||
    (currentStep === 1 && !form.lifestyle) ||
    (currentStep === 2 && !form.goals);

  const goNext = () => !nextDisabled && setCurrentStep((s) => s + 1);
  const goPrev = () => currentStep === 0 ? router.back() : setCurrentStep((s) => s - 1);

  const stepInfo = steps[currentStep];

  return (
    <SafeAreaView className="flex-1 bg-[#F7F7F5">
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView showsVerticalScrollIndicator={false}>

          {/* HEADER */}
          <View className="flex-row items-center px-4 py-4">
            <TouchableOpacity onPress={() => router.back()} className="p-2">
              <ArrowLeft size={22} color="#1E293B" />
            </TouchableOpacity>
            <Text className="ml-2 text-lg font-semibold text-gray-900">Biological Age Assessment</Text>
          </View>

          {/* MAIN CARD */}
          <View className="bg-white mx-4 mt-2 p-6 rounded-2xl shadow-sm">

            {/* Progress header */}
            <View className="flex-row justify-between mb-4">
              <Text className="text-xs text-gray-500">Step {currentStep + 1} of 4</Text>
              <Text className="text-xs text-green-700 font-semibold">
                {((currentStep + 1) / 4 * 100).toFixed(0)}% Complete
              </Text>
            </View>

            {/* Progress bar */}
            <View className="h-1.5 bg-gray-200 rounded-full mb-6 overflow-hidden">
              <View
                className="h-full bg-green-700 rounded-full"
                style={{ width: `${((currentStep + 1) / 4) * 100}%` }}
              />
            </View>

            {/* Icon */}
            <View className="items-center mt-4">
              <View className="w-16 h-16 rounded-full bg-green-100 items-center justify-center">
                <IconFor name={stepInfo.icon} />
              </View>
            </View>

            {/* TITLES */}
            <Text className="text-xl text-center mt-4 font-semibold text-gray-900">
              {stepInfo.title}
            </Text>

            <Text className="text-green-700 text-center text-base font-medium mt-1">
              {stepInfo.subtitle}
            </Text>

            <Text className="text-gray-500 text-center text-sm px-2 mt-3 leading-5">
              {stepInfo.description}
            </Text>

            {/* ---------------- STEP 1: AGE + GENDER ---------------- */}
            {currentStep === 0 && (
              <View className="mt-8 px-2">
                <Text className="text-sm font-semibold text-gray-800 mb-2">
                  What's your age?
                </Text>
                <TextInput
                  className="border border-gray-300 rounded-lg px-4 py-3 bg-white"
                  keyboardType="numeric"
                  value={form.age}
                  onChangeText={(v) => setForm({ ...form, age: v })}
                  placeholder="Enter your age"
                />

                <Text className="text-sm font-semibold text-gray-800 mt-5 mb-2">
                  Gender
                </Text>

                <View className="flex-row justify-between">
                  {["Male", "Female", "Other"].map((g) => (
                    <TouchableOpacity
                      key={g}
                      className={`flex-1 py-3 mx-1 rounded-lg border text-center ${form.gender === g
                        ? "bg-green-50 border-green-600"
                        : "border-gray-300 bg-white"
                        }`}
                      onPress={() => setForm({ ...form, gender: g })}
                    >
                      <Text
                        className={`${form.gender === g ? "text-green-700 font-medium" : "text-gray-700"
                          }`}
                      >
                        {g}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* ---------------- STEP 2: LIFESTYLE ---------------- */}
            {currentStep === 1 && (
              <View className="mt-8 px-2">
                <Text className="text-sm font-semibold text-gray-800 mb-2">
                  How would you describe your current lifestyle?
                </Text>

                {[
                  "Sedentary (little to no exercise)",
                  "Lightly active (1–3 days/week)",
                  "Moderately active (3–5 days/week)",
                  "Very active (6–7 days/week)",
                ].map((item) => (
                  <TouchableOpacity
                    key={item}
                    onPress={() => setForm({ ...form, lifestyle: item })}
                    className={`p-3 mt-3 rounded-lg border ${form.lifestyle === item
                      ? "border-green-600 bg-green-50"
                      : "border-gray-300 bg-white"
                      }`}
                  >
                    <Text
                      className={`${form.lifestyle === item
                        ? "text-green-700 font-medium"
                        : "text-gray-700"
                        }`}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* ---------------- STEP 3: GOALS ---------------- */}
            {currentStep === 2 && (
              <View className="mt-8 px-2">
                <Text className="text-sm font-semibold text-gray-800 mb-2">
                  What's your primary health goal?
                </Text>

                {[
                  "Increase energy and vitality",
                  "Improve physical fitness",
                  "Enhance mental clarity",
                  "Prevent age-related diseases",
                  "Optimize overall longevity",
                ].map((g) => (
                  <TouchableOpacity
                    key={g}
                    onPress={() => setForm({ ...form, goals: g })}
                    className={`p-3 mt-3 rounded-lg border ${form.goals === g
                      ? "border-green-600 bg-green-50"
                      : "border-gray-300 bg-white"
                      }`}
                  >
                    <Text
                      className={`${form.goals === g
                        ? "text-green-700 font-medium"
                        : "text-gray-700"
                        }`}
                    >
                      {g}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* ---------------- STEP 4: RESULTS ---------------- */}
            {currentStep === 3 && (
              <View className="mt-10 px-2">
                {/* AGE COMPARE */}
                <View className="flex-row justify-between space-x-4">
                  <View className="flex-1 bg-green-50 rounded-xl p-5 items-center">
                    <Text className="text-4xl font-extrabold text-green-800">
                      {chronologicalAge}
                    </Text>
                    <Text className="text-gray-700 mt-1">Chronological Age</Text>
                  </View>

                  <View className="flex-1 bg-white rounded-xl border border-green-100 p-5 items-center">
                    <Text className="text-4xl font-extrabold text-green-800">
                      {biologicalAge}
                    </Text>
                    <Text className="text-gray-700 mt-1">Biological Age</Text>
                  </View>
                </View>

                {/* MESSAGE */}
                <View className="bg-green-50 p-4 rounded-lg mt-6">
                  <View className="flex-row justify-center mb-2">
                    <TrendingUp size={20} color="#166534" />
                  </View>

                  <Text className="text-green-800 font-bold text-center text-lg">
                    Congratulations!
                  </Text>

                  <Text className="text-gray-700 text-center mt-2">
                    Your biological age is{" "}
                    <Text className="font-bold">
                      {chronologicalAge - biologicalAge} years younger
                    </Text>{" "}
                    than your chronological age.
                  </Text>

                  <Text className="text-gray-500 text-xs text-center mt-2">
                    With improvement strategies, you may enhance it by {improvement}% in 6 months.
                  </Text>
                </View>
              </View>
            )}

            {/* ---------------- NAVIGATION ---------------- */}
            <View className="flex-row justify-between mt-10">
              <TouchableOpacity
                onPress={goPrev}
                className="flex-row items-center px-4 py-2 bg-white border border-gray-300 rounded-lg"
              >
                <ArrowLeft size={16} color="#374151" />
                <Text className="ml-2 text-gray-700">Previous</Text>
              </TouchableOpacity>

              {currentStep < 3 && (
                <TouchableOpacity
                  disabled={nextDisabled}
                  onPress={goNext}
                  className={`flex-row items-center px-5 py-2 rounded-lg ${nextDisabled ? "bg-gray-300" : "bg-green-800"
                    }`}
                >
                  <Text
                    className={`mr-2 font-semibold ${nextDisabled ? "text-gray-500" : "text-white"
                      }`}
                  >
                    Next Step
                  </Text>
                  <ArrowRight size={16} color={nextDisabled ? "#6B7280" : "white"} />
                </TouchableOpacity>
              )}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
