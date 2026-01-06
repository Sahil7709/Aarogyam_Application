import { useFocusEffect, useRouter } from "expo-router";
import {
  ActivityIcon,
  Apple,
  ArrowRight,
  Calendar,
  Dna,
  Droplet,
  FileText,
  MessageCircle,
  Pill,
  Shield,
  TrendingUp,
  Users,
  Heart,
} from "lucide-react-native";
import React, { useCallback, useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { reportAPI } from "../../utils/api";
import { getUserProfile } from "../../utils/twilioAuth";

// Define the MedicalReport type
// Helper function to convert category values to display names
const getCategoryDisplayName = (category: string): string => {
  const categoryMap: { [key: string]: string } = {
    'blood-test': 'Hematology',
    'gut-test': 'Gastroenterology',
    'urine-test': 'Urology',
    'liver-function': 'Hepatology',
    'kidney-function': 'Nephrology',
    'lipid-profile': 'Cardiology',
    'thyroid-test': 'Endocrinology',
    'diabetes-panel': 'Diabetes',
    'cardiac-markers': 'Cardiac',
    'inflammatory-markers': 'Inflammatory',
    'vitamin-levels': 'Vitamin',
    'mineral-levels': 'Mineral',
    'hormone-test': 'Hormone',
    'tumor-markers': 'Tumor',
    'allergy-test': 'Allergy',
    'immunology-test': 'Immunology',
    'coagulation-profile': 'Coagulation',
    'electrolyte-panel': 'Electrolyte',
  };
  return categoryMap[category] || category.charAt(0).toUpperCase() + category.slice(1).replace(/-/g, ' ');
};

interface MedicalReport {
  _id: string;
  category: string;
  date: string;
  results?: any;
  notes?: string;
}

export default function Home() {
  const router = useRouter();
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedReport, setSelectedReport] = useState<MedicalReport | null>(
    null
  );
  const [showReportModal, setShowReportModal] = useState(false);
  const [user, setUser] = useState<any>(null);

  useFocusEffect(
    useCallback(() => {
      const fetchUser = async () => {
        const result = await getUserProfile();

        if (result.success && result.user) {
          setUser(result.user);
        }
      };

      fetchUser();
    }, [])
  );
  useFocusEffect(
    useCallback(() => {
      fetchReports();
    }, [])
  );
  const fetchReports = async () => {
    setLoading(true);
    const { data, error } = await reportAPI.getReports();
    setLoading(false);

    if (data && data.reports) {
      setReports(data.reports.slice(0, 3)); // Show only the 3 most recent reports
    }
  };

  const openReportModal = (report: MedicalReport) => {
    setSelectedReport(report);
    setShowReportModal(true);
  };

  const closeReportModal = () => {
    setShowReportModal(false);
    setSelectedReport(null);
  };

  const renderReportResults = (report: MedicalReport) => {
    if (!report.results) return null;

    // For blood test results, show key values
    if (report.category === "blood-test") {
      const keys = Object.keys(report.results);
      if (keys.length > 0) {
        return (
          <View className="mt-3">
            <Text className="text-xs text-gray-500">Key Results:</Text>
            <View className="flex-row flex-wrap mt-2">
              {keys.slice(0, 3).map((key) => (
                <Text
                  key={key}
                  className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded mr-1.5 mb-1.5"
                >
                  {key}: {report.results[key] as string}
                </Text>
              ))}
              {keys.length > 3 && (
                <Text className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded mr-1.5 mb-1.5">
                  +{keys.length - 3} more
                </Text>
              )}
            </View>
          </View>
        );
      }
    }

    // For urine test results, show key values
    if (report.category === "urine-test") {
      const keys = Object.keys(report.results);
      if (keys.length > 0) {
        return (
          <View className="mt-3">
            <Text className="text-xs text-gray-500">Key Results:</Text>
            <View className="flex-row flex-wrap mt-2">
              {keys.slice(0, 3).map((key) => (
                <Text
                  key={key}
                  className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded mr-1.5 mb-1.5"
                >
                  {key}: {report.results[key] as string}
                </Text>
              ))}
              {keys.length > 3 && (
                <Text className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded mr-1.5 mb-1.5">
                  +{keys.length - 3} more
                </Text>
              )}
            </View>
          </View>
        );
      }
    }

    return null;
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ---------------------- HEADER ------------------------- */}
        <View className="bg-teal-600 mx-4 mt-3 rounded-3xl p-5">
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-white text-xl font-semibold">
                Welcome {user?.name || "User"}
              </Text>
              <Text className="text-white/80 text-sm mt-1">
                How are you feeling today?
              </Text>
            </View>
          </View>

          {/* Health Tip */}
          <View className="px-4 mt-6 mb-10">
            <Text className="text-white font-bold text-lg">
              Health Tip of the Day
            </Text>

            <Text className="text-white/90 mt-2 text-sm leading-5">
              Drink at least 8 glasses of water daily to stay hydrated and
              maintain optimal health.
            </Text>
          </View>
        </View>

        {/* ---------------------- QUICK ACTIONS ------------------------- */}
        <Text className="text-lg font-semibold mt-6 mb-3 px-4">
          Quick Actions
        </Text>

        <View className="flex-row justify-between px-4 flex-wrap gap-y-4">
          <QuickButton
            icon={<Calendar size={26} color="white" />}
            title="Book"
            bg="bg-blue-500"
            onPress={() => router.push("/screens/appointment")}
          />

          <QuickButton
            icon={<ActivityIcon size={26} color="white" />}
            title="Trends"
            bg="bg-purple-500"
            // onPress={() => router.push("/screens/activity")}
            onPress={() => router.push("/")}
          />

          <QuickButton
            icon={<FileText size={26} color="white" />}
            title="Records"
            bg="bg-teal-500"
            onPress={() => router.push("/screens/records")}
          />

          <QuickButton
            icon={<MessageCircle size={26} color="white" />}
            title="Chat"
            bg="bg-green-500"
            onPress={() => router.push("/screens/chat")}
          />
        </View>

        {/* ---------------------- MEDICAL REPORTS ------------------------- */}
        <View className="mt-12 px-4">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-semibold text-gray-900">
              Your Medical Reports
            </Text>
            <TouchableOpacity
              onPress={() => router.push("/screens/records" as any)}
            >
              <Text className="text-teal-600 font-medium">View all</Text>
            </TouchableOpacity>
          </View>
          {loading ? (
            <View className="bg-white rounded-2xl p-4 shadow-sm">
              <Text className="text-gray-500 text-center py-4">
                Loading reports...
              </Text>
            </View>
          ) : reports.length > 0 ? (
            <View className="space-y-3">
              {reports.map((report: MedicalReport) => (
                <TouchableOpacity
                  key={report._id}
                  className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
                  onPress={() => openReportModal(report)}
                >
                  <View className="flex-row justify-between items-start">
                    <View className="flex-1">
                      <Text className="font-semibold text-gray-900 capitalize text-lg">
                        {getCategoryDisplayName(report.category)}
                      </Text>
                      <Text className="text-gray-500 text-sm mt-1">
                        {new Date(report.date).toLocaleDateString()}
                      </Text>
                      <View className="flex-row mt-2">
                        <Text className="text-xs bg-teal-100 text-teal-800 px-2.5 py-1 rounded capitalize">
                          {report.category}
                        </Text>
                      </View>
                      {renderReportResults(report)}
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <Text className="text-gray-500 text-center py-4">
                No medical reports available yet.
              </Text>
            </View>
          )}
        </View>

        {/* Report Detail Modal */}
        {showReportModal && selectedReport && (
          <View className="absolute inset-0 bg-black/50 z-50 justify-center items-center p-4">
            <View className="bg-white rounded-3xl p-6 w-full max-w-md max-h-[80%]">
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-xl font-bold text-gray-900 capitalize">
                  {getCategoryDisplayName(selectedReport.category)}
                </Text>
                <TouchableOpacity onPress={closeReportModal}>
                  <Text className="text-teal-600 font-bold">Close</Text>
                </TouchableOpacity>
              </View>

              <ScrollView className="max-h-[60vh]">
                <View className="mb-4">
                  <Text className="text-gray-500 text-sm">Category</Text>
                  <Text className="text-gray-900 capitalize">
                    {selectedReport.category}
                  </Text>
                </View>

                <View className="mb-4">
                  <Text className="text-gray-500 text-sm">Date</Text>
                  <Text className="text-gray-900">
                    {new Date(selectedReport.date).toLocaleDateString()}
                  </Text>
                </View>

                {selectedReport.results && (
                  <View className="mb-4">
                    <Text className="text-gray-500 text-sm">Results</Text>
                    <View className="bg-gray-50 rounded-xl p-3 mt-1">
                      {Object.entries(selectedReport.results).map(
                        ([key, value]) => (
                          <View
                            key={key}
                            className="flex-row justify-between py-1"
                          >
                            <Text className="text-gray-700 capitalize">
                              {key.replace(/([A-Z])/g, " $1").trim()}
                            </Text>
                            <Text className="text-gray-900 font-medium">
                              {String(value)}
                            </Text>
                          </View>
                        )
                      )}
                    </View>
                  </View>
                )}

                {selectedReport.notes && (
                  <View className="mb-4">
                    <Text className="text-gray-500 text-sm">Notes</Text>
                    <Text className="text-gray-900">
                      {selectedReport.notes}
                    </Text>
                  </View>
                )}

                <TouchableOpacity
                  className="bg-teal-600 py-3 rounded-2xl items-center mt-4"
                  onPress={() => {
                    closeReportModal();
                    router.push({
                      pathname: "/screens/reportDetail",
                      params: { reportId: selectedReport._id },
                    } as any);
                  }}
                >
                  <Text className="text-white font-bold">View Full Report</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </View>
        )}

        {/* Report Analysis Section */}
        <View className="mt-12 px-4">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-semibold text-gray-900">
              Health Trend Analysis
            </Text>
            <TouchableOpacity
              onPress={() => router.push("/screens/reportAnalysis" as any)}
            >
              <Text className="text-teal-600 font-medium">View all</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
            onPress={() => router.push("/screens/reportAnalysis" as any)}
          >
            <View className="flex-row items-center">
              <View className="w-12 h-12 rounded-full bg-teal-100 items-center justify-center mr-4">
                <Heart size={24} color="#0d9488" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-gray-900 text-lg">
                  Analyze Your Health Trends
                </Text>
                <Text className="text-gray-500 text-sm mt-1">
                  Compare your last 3 reports to see health trends
                </Text>
              </View>
              <ArrowRight size={20} color="#9ca3af" />
            </View>
          </TouchableOpacity>
        </View>

        {/* ---------------------- BIOLOGICAL ASSESSMENT ------------------------- */}
        <View className="mt-12 px-4">
          <View className="flex-row justify-between">
            {/* Card 1 */}
            <InfoCard
              icon={<ActivityIcon size={22} color="#0d9488" />}
              title="15 Minutes"
              description="Quick and comprehensive assessment"
            />

            {/* Card 2 */}
            <InfoCard
              icon={<Shield size={22} color="#0d9488" />}
              title="Science-Based"
              description="Validated by research and clinical data"
            />

            {/* Card 3 */}
            <InfoCard
              icon={<TrendingUp size={22} color="#0d9488" />}
              title="Actionable Insights"
              description="Personalized recommendations"
            />
          </View>

          {/* CTA Button */}
          <TouchableOpacity
            onPress={() => router.push("/screens/BiologicalAssessment")}
            className="bg-teal-600 mt-8 rounded-xl py-4 flex-row justify-center items-center"
          >
            <Text className="text-white font-semibold text-lg">
              Start Your Assessment
            </Text>
            <ArrowRight size={18} color="#fff" className="ml-2" />
          </TouchableOpacity>

          {/* <Text className="text-center text-gray-500 text-xs mt-3">
            Free • No registration required • Results in 5 minutes
          </Text> */}
        </View>

        {/* ---------------------- SERVICES ------------------------- */}
        <View className="mt-12 px-4">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-semibold text-gray-900">
              Our Services
            </Text>
            <TouchableOpacity
              onPress={() => router.push("/screens/detailed" as any)}
            >
              <Text className="text-teal-600 font-medium">View more</Text>
            </TouchableOpacity>
          </View>

          <View className="space-y-5">
            {/* Service Components */}
            <ServiceCard
              icon={<Users size={28} color="#1E3A8A" />}
              title="Precision Medicine"
              subtitle="Personalized Health Protocol"
              color="bg-blue-50"
              onPress={() =>
                router.push({
                  pathname: "/screens/service",
                  params: {
                    data: JSON.stringify({
                      title: "Precision Medicine",
                      subtitle: "Personalized Health Protocol",
                      description:
                        "AI-powered diagnostics & predictive health insights tailored to your biology.",
                      gradient: ["#3B82F6", "#1E40AF"],
                    }),
                  },
                })
              }
            />

            <ServiceCard
              icon={<Dna size={28} color="#047857" />}
              title="Sexual Wellness"
              subtitle="Men’s Health Optimization"
              color="bg-emerald-50"
              onPress={() =>
                router.push({
                  pathname: "/screens/service",
                  params: {
                    data: JSON.stringify({
                      title: "Sexual Wellness",
                      subtitle: "Men’s Health Optimization",
                      description:
                        "Hormone optimization, sexual health, fertility & vitality restoration.",
                      gradient: ["#10B981", "#059669"],
                    }),
                  },
                })
              }
            />

            <ServiceCard
              icon={<Apple size={28} color="#C2410C" />}
              title="Nutrition Service"
              subtitle="Balanced Living Support"
              color="bg-orange-50"
              onPress={() =>
                router.push({
                  pathname: "/screens/service",
                  params: {
                    data: JSON.stringify({
                      title: "Nutrition Service",
                      subtitle: "Healthy Eating, Balanced Living",
                      description:
                        "Personalized nutrition plans based on genetics and lifestyle.",
                      gradient: ["#F97316", "#EA580C"],
                    }),
                  },
                })
              }
            />

            <ServiceCard
              icon={<Droplet size={28} color="#0E7490" />}
              title="IV Therapy"
              subtitle="Energy & Recovery Boost"
              color="bg-cyan-50"
              onPress={() =>
                router.push({
                  pathname: "/screens/service",
                  params: {
                    data: JSON.stringify({
                      title: "IV Therapy",
                      subtitle: "Hydration • Energy • Recovery",
                      description:
                        "Custom IV drips for immunity, detox, and rapid recovery.",
                      gradient: ["#06B6D4", "#0891B2"],
                    }),
                  },
                })
              }
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* -----------------------------------------
        REUSABLE COMPONENTS
------------------------------------------- */

const QuickButton = ({
  icon,
  title,
  bg,
  onPress,
}: {
  icon: React.ReactNode;
  title: string;
  bg: string;
  onPress: () => void;
}) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.7}
    className="items-center"
  >
    <View className={`w-14 h-14 rounded-2xl ${bg} justify-center items-center`}>
      {icon}
    </View>
    <Text className="mt-1 text-gray-600 text-sm">{title}</Text>
  </TouchableOpacity>
);

const InfoCard = ({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) => (
  <View className="bg-white rounded-2xl p-5 shadow-sm w-[32%] items-center border border-gray-100">
    <View className="w-12 h-12 rounded-full bg-teal-50 items-center justify-center mb-3">
      {icon}
    </View>
    <Text className="text-base font-semibold text-gray-900 text-center">
      {title}
    </Text>
    <Text className="text-xs text-gray-500 text-center mt-1">
      {description}
    </Text>
  </View>
);

const ServiceCard = ({
  icon,
  title,
  subtitle,
  color,
  onPress,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  color: string;
  onPress: () => void;
}) => (
  <TouchableOpacity
    className={`${color} rounded-2xl p-5 flex-row items-center shadow-sm border border-gray-100`}
    activeOpacity={0.9}
  >
    <View className="w-14 h-14 rounded-xl bg-white/40 justify-center items-center mr-4">
      {icon}
    </View>

    <View className="flex-1">
      <Text className="font-semibold text-base text-gray-900">{title}</Text>
      <Text className="text-gray-500 text-sm">{subtitle}</Text>
    </View>
  </TouchableOpacity>
);
