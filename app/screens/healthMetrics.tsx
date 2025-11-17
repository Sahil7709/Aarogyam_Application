import { useRouter } from "expo-router";
import {
    Activity,
    Calendar,
    ChevronRight,
    Droplets,
    Heart,
    Plus,
    Scale,
    Thermometer,
    TrendingUp,
} from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HealthMetrics() {
  const router = useRouter();
  const [selectedMetric, setSelectedMetric] = useState("heartRate");

  // Mock data for health metrics
  const metrics = [
    { 
      id: "heartRate", 
      title: "Heart Rate", 
      value: "72", 
      unit: "bpm", 
      icon: Heart, 
      color: "bg-red-100", 
      iconColor: "#ef4444",
      history: [
        { date: "Nov 15", value: "72" },
        { date: "Nov 14", value: "75" },
        { date: "Nov 13", value: "70" },
        { date: "Nov 12", value: "73" },
      ]
    },
    { 
      id: "bloodPressure", 
      title: "Blood Pressure", 
      value: "120/80", 
      unit: "mmHg", 
      icon: Activity, 
      color: "bg-blue-100", 
      iconColor: "#3b82f6",
      history: [
        { date: "Nov 15", value: "120/80" },
        { date: "Nov 14", value: "122/82" },
        { date: "Nov 13", value: "118/78" },
        { date: "Nov 12", value: "121/80" },
      ]
    },
    { 
      id: "bloodSugar", 
      title: "Blood Sugar", 
      value: "95", 
      unit: "mg/dL", 
      icon: Droplets, 
      color: "bg-purple-100", 
      iconColor: "#8b5cf6",
      history: [
        { date: "Nov 15", value: "95" },
        { date: "Nov 14", value: "98" },
        { date: "Nov 13", value: "92" },
        { date: "Nov 12", value: "96" },
      ]
    },
    { 
      id: "weight", 
      title: "Weight", 
      value: "70", 
      unit: "kg", 
      icon: Scale, 
      color: "bg-green-100", 
      iconColor: "#22c55e",
      history: [
        { date: "Nov 15", value: "70" },
        { date: "Nov 1", value: "70.5" },
        { date: "Oct 15", value: "71" },
        { date: "Oct 1", value: "71.2" },
      ]
    },
    { 
      id: "temperature", 
      title: "Temperature", 
      value: "98.6", 
      unit: "°F", 
      icon: Thermometer, 
      color: "bg-orange-100", 
      iconColor: "#f59e0b",
      history: [
        { date: "Nov 15", value: "98.6" },
        { date: "Nov 14", value: "98.4" },
        { date: "Nov 13", value: "98.7" },
        { date: "Nov 12", value: "98.6" },
      ]
    },
  ];

  const selectedMetricData = metrics.find(metric => metric.id === selectedMetric);

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Health Metrics</Text>
            <Text className="text-gray-500">Track your vital health indicators</Text>
          </View>
          <TouchableOpacity className="bg-white p-3 rounded-full shadow-sm">
            <Plus size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Metrics Overview */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">Vital Metrics</Text>
          <View className="flex-row flex-wrap justify-between">
            {metrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <TouchableOpacity
                  key={metric.id}
                  className={`w-[48%] bg-white rounded-2xl p-4 mb-3 ${
                    selectedMetric === metric.id ? "border-2 border-teal-500" : ""
                  }`}
                  onPress={() => setSelectedMetric(metric.id)}
                >
                  <View className="flex-row justify-between items-start">
                    <View className={`${metric.color} w-10 h-10 rounded-full items-center justify-center`}>
                      <Icon size={20} color={metric.iconColor} />
                    </View>
                    <TrendingUp size={16} color="#10b981" />
                  </View>
                  <Text className="text-gray-500 text-sm mt-2">{metric.title}</Text>
                  <Text className="text-2xl font-bold text-gray-900 mt-1">
                    {metric.value} <Text className="text-gray-500 text-sm font-normal">{metric.unit}</Text>
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Detailed View */}
        {selectedMetricData && (
          <View className="mb-6">
            <View className="bg-white rounded-2xl p-5 shadow-sm">
              <View className="flex-row justify-between items-center mb-4">
                <View className="flex-row items-center">
                  <View className={`${selectedMetricData.color} w-12 h-12 rounded-full items-center justify-center mr-3`}>
                    {React.createElement(selectedMetricData.icon, { size: 24, color: selectedMetricData.iconColor })}
                  </View>
                  <View>
                    <Text className="text-xl font-bold text-gray-900">{selectedMetricData.title}</Text>
                    <Text className="text-gray-500">Today's reading</Text>
                  </View>
                </View>
                <TouchableOpacity className="bg-teal-500 px-4 py-2 rounded-full">
                  <Text className="text-white font-semibold">Log Reading</Text>
                </TouchableOpacity>
              </View>

              <View className="bg-gray-50 rounded-xl p-4 mb-4">
                <Text className="text-4xl font-bold text-gray-900 text-center">
                  {selectedMetricData.value}
                  <Text className="text-gray-500 text-lg font-normal"> {selectedMetricData.unit}</Text>
                </Text>
              </View>

              <View className="flex-row justify-between mb-2">
                <Text className="text-gray-500">Date</Text>
                <Text className="text-gray-500">Reading</Text>
              </View>

              {selectedMetricData.history.map((entry, index) => (
                <View 
                  key={index} 
                  className="flex-row justify-between py-3"
                  style={index !== selectedMetricData.history.length - 1 ? { borderBottomWidth: 1, borderBottomColor: '#e5e7eb' } : {}}
                >
                  <Text className="text-gray-700">{entry.date}</Text>
                  <Text className="text-gray-900 font-medium">{entry.value} {selectedMetricData.unit}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Quick Log */}
        <View className="bg-white rounded-2xl p-5 mb-6 shadow-sm">
          <Text className="text-lg font-bold text-gray-900 mb-4">Quick Log</Text>
          
          <View className="flex-row items-center bg-gray-50 rounded-xl px-4 py-3 mb-4">
            <Calendar size={20} color="#9ca3af" />
            <TextInput
              placeholder="Select date"
              className="flex-1 ml-3 text-gray-700"
              editable={false}
              value={new Date().toLocaleDateString()}
            />
            <ChevronRight size={20} color="#9ca3af" />
          </View>
          
          <View className="flex-row items-center bg-gray-50 rounded-xl px-4 py-3">
            <Activity size={20} color="#9ca3af" />
            <TextInput
              placeholder="Enter reading"
              className="flex-1 ml-3 text-gray-700"
              keyboardType="numeric"
            />
            <Text className="text-gray-500">{selectedMetricData?.unit || ""}</Text>
          </View>
          
          <TouchableOpacity className="bg-teal-500 py-4 rounded-xl mt-4">
            <Text className="text-center text-white font-semibold">Save Reading</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}