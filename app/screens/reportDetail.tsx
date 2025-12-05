import { router, useLocalSearchParams } from "expo-router";
import { ChevronLeft, FileText, Calendar, User, Hospital, FileSearch } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { Alert, Text, TouchableOpacity, View, ScrollView, Modal } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { reportAPI } from "../../utils/api";

interface MedicalReport {
  _id: string;
  category: string;
  date: string;
  results?: any;
  notes?: string;
}

export default function ReportDetailScreen() {
  const { reportId } = useLocalSearchParams();
  const [report, setReport] = useState<MedicalReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [showReportModal, setShowReportModal] = useState(false);

  useEffect(() => {
    if (reportId) {
      fetchReport();
    }
  }, [reportId]);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const { data, error } = await reportAPI.getReportById(reportId as string);
      
      if (data && data.report) {
        setReport(data.report);
      } else {
        Alert.alert("Error", error || "Failed to fetch report details");
        router.back();
      }
    } catch (err) {
      console.error("Error fetching report:", err);
      Alert.alert("Error", "An unexpected error occurred");
      router.back();
    } finally {
      setLoading(false);
    }
  };

  const formatDateDisplay = (dateString: string | Date) => {
    // Handle Date object
    if (dateString instanceof Date) {
      return dateString.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
    
    // Handle ISO date format
    if (typeof dateString === 'string' && dateString.includes('T')) {
      const datePart = dateString.split('T')[0];
      const [year, month, day] = datePart.split('-').map(Number);
      const date = new Date(year, month - 1, day);
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
    
    // Handle YYYY-MM-DD format
    if (typeof dateString === 'string' && dateString.match(/^\d{4}-\d{2}-\d{2}$/)) {
      const [year, month, day] = dateString.split('-').map(Number);
      const date = new Date(year, month - 1, day);
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
    
    // Fallback
    if (typeof dateString === 'string') {
      const date = new Date(dateString);
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      }
    }
    
    // Final fallback
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderResults = () => {
    if (!report?.results) return null;

    // For blood test results
    if (report.category === 'blood-test') {
      return (
        <View className="bg-white rounded-2xl p-5 mb-5 shadow-sm">
          <Text className="text-xl font-bold text-gray-900 mb-4">Test Results</Text>
          <View className="space-y-3">
            {Object.entries(report.results).map(([key, value]) => (
              <View key={key} className="flex-row justify-between items-center py-2 border-b border-gray-100">
                <Text className="text-gray-700 capitalize text-base">{key.replace(/([A-Z])/g, ' $1').trim()}</Text>
                <Text className="text-gray-900 font-medium text-base">{String(value)}</Text>
              </View>
            ))}
          </View>
        </View>
      );
    }

    // For urine test results
    if (report.category === 'urine-test') {
      return (
        <View className="bg-white rounded-2xl p-5 mb-5 shadow-sm">
          <Text className="text-xl font-bold text-gray-900 mb-4">Test Results</Text>
          <View className="space-y-3">
            {Object.entries(report.results).map(([key, value]) => (
              <View key={key} className="flex-row justify-between items-center py-2 border-b border-gray-100">
                <Text className="text-gray-700 capitalize text-base">{key.replace(/([A-Z])/g, ' $1').trim()}</Text>
                <Text className="text-gray-900 font-medium text-base">{String(value)}</Text>
              </View>
            ))}
          </View>
        </View>
      );
    }

    // For other report types with findings
    if (report.results.findings || report.results.impressions) {
      return (
        <View className="bg-white rounded-2xl p-5 mb-5 shadow-sm">
          <Text className="text-xl font-bold text-gray-900 mb-4">Report Details</Text>
          {report.results.findings && (
            <View className="mb-4">
              <Text className="text-gray-700 font-medium mb-2">Findings</Text>
              <Text className="text-gray-900">{report.results.findings}</Text>
            </View>
          )}
          {report.results.impressions && (
            <View>
              <Text className="text-gray-700 font-medium mb-2">Impressions</Text>
              <Text className="text-gray-900">{report.results.impressions}</Text>
            </View>
          )}
        </View>
      );
    }

    // Generic results display
    return (
      <View className="bg-white rounded-2xl p-5 mb-5 shadow-sm">
        <Text className="text-xl font-bold text-gray-900 mb-4">Report Data</Text>
        <Text className="text-gray-900">{JSON.stringify(report.results, null, 2)}</Text>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50 justify-center items-center">
        <Text className="text-gray-500">Loading report details...</Text>
      </SafeAreaView>
    );
  }

  if (!report) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50 justify-center items-center">
        <Text className="text-gray-500">Report not found</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="mt-4 bg-teal-600 py-3 px-6 rounded-2xl"
        >
          <Text className="text-white font-bold">Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Header */}
        <View className="flex-row items-center px-5 pt-5 pb-4">
          <TouchableOpacity
            onPress={() => router.back()}
            className="bg-white p-3 rounded-2xl shadow-lg mr-3"
          >
            <ChevronLeft size={24} color="#0d9488" />
          </TouchableOpacity>
          <View>
            <Text className="text-2xl font-bold text-gray-900">Report Details</Text>
            <Text className="text-gray-500">View your medical report</Text>
          </View>
        </View>

        <View className="px-5 mt-2">
          {/* Report Card */}
          <View className="bg-white rounded-3xl p-6 mb-6 shadow-lg">
            <View className="flex-row justify-between items-start mb-5">
              <View className="flex-1">
                <Text className="text-2xl font-bold text-gray-900 capitalize">{report.category}</Text>
                <Text className="text-gray-500 mt-1 capitalize">{report.category.replace(/-/g, ' ')}</Text>
              </View>
              <View className="bg-teal-100 px-3 py-1.5 rounded-full">
                <Text className="text-sm font-bold text-teal-700 capitalize">
                  {report.category || 'General'}
                </Text>
              </View>
            </View>

            <View className="border-t border-gray-100 pt-5">
              <View className="flex-row items-center mb-4">
                <Calendar size={20} color="#94a3b8" />
                <Text className="text-gray-700 ml-3 text-base">{formatDateDisplay(report.date)}</Text>
              </View>
            </View>

            {report.notes && (
              <View className="border-t border-gray-100 pt-5 mt-5">
                <View className="flex-row items-center mb-3">
                  <FileText size={20} color="#94a3b8" />
                  <Text className="text-gray-700 font-medium ml-3 text-base">Notes</Text>
                </View>
                <Text className="text-gray-600 ml-7 text-base">{report.notes}</Text>
              </View>
            )}
          </View>

          {/* Results Section */}
          {renderResults()}

          {/* View Report Button */}
          <TouchableOpacity
            onPress={() => setShowReportModal(true)}
            className="bg-teal-600 py-4 rounded-2xl shadow-lg mb-6 flex-row items-center justify-center"
          >
            <FileSearch size={20} color="white" />
            <Text className="text-white font-bold ml-2 text-base">View Full Report</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Report Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showReportModal}
        onRequestClose={() => setShowReportModal(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/50 p-4">
          <View className="bg-white rounded-3xl p-6 w-full max-w-md max-h-[80%]">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-xl font-bold text-gray-900">Full Report</Text>
              <TouchableOpacity
                onPress={() => setShowReportModal(false)}
                className="p-2"
              >
                <Text className="text-teal-600 font-bold">Close</Text>
              </TouchableOpacity>
            </View>
            
            <ScrollView className="max-h-[60vh]">
              <Text className="text-gray-900 font-mono text-sm">
                {JSON.stringify(report, null, 2)}
              </Text>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}