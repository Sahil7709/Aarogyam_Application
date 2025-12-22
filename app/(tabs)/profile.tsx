import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  Activity,
  Bell,
  ChevronRight,
  Droplets,
  Edit3,
  Heart,
  MapPin,
  Phone,
  RulerIcon,
  Scale,
  Calendar,
  FileText,
  User,
  Plus
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View, Alert, ActivityIndicator, Modal, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { signOut, getUserProfile, updateUserProfile } from "../../utils/twilioAuth";

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [viewAllModalVisible, setViewAllModalVisible] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    bloodGroup: "",
    height: "",
    weight: "",
    allergies: "",
    location: "", // Added location field
    additionalHealthInfo: [] as { title: string; value: string }[]
  });
  const [updating, setUpdating] = useState(false);

  // User health data
  const healthMetrics = [
    { title: "Blood Group", value: user?.bloodGroup || "Not provided", icon: Droplets, color: "bg-red-100", iconColor: "#0d9488" },
    { title: "Height", value: user?.height || "Not provided", icon: RulerIcon, color: "bg-green-100", iconColor: "#0d9488" },
    { title: "Weight", value: user?.weight || "Not provided", icon: Scale, color: "bg-green-100", iconColor: "#0d9488" },
    { title: "Allergies", value: user?.allergies || "None reported", icon: Activity, color: "bg-blue-100", iconColor: "#0d9488" },
  ];

  // Health conditions
  const healthConditions = [
    { condition: "Hypertension", status: "Stable", date: "Diagnosed: Jan 2023" },
    { condition: "Diabetes Type 2", status: "Managed", date: "Diagnosed: Mar 2022" },
  ];

  // Recent activity
  const recentActivity = [
    { id: 1, title: "Appointment with Dr. Priya Sharma", time: "2 days ago", type: "appointment" },
    { id: 2, title: "Uploaded new medical record", time: "1 week ago", type: "record" },
    { id: 3, title: "Updated medication list", time: "2 weeks ago", type: "medication" },
  ];

  // Fetch user profile on component mount
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const result = await getUserProfile();
        if (result.success) {
          setUser(result.user);
          // Initialize edit form with user data
          setEditForm({
            name: result.user.name || "",
            email: result.user.email || "",
            phone: result.user.phone || "",
            bloodGroup: result.user.bloodGroup || "",
            height: result.user.height || "",
            weight: result.user.weight || "",
            allergies: result.user.allergies || "",
            location: result.user.location || "", // Added location field
            additionalHealthInfo: result.user.additionalHealthInfo || []
          });
        } else {
          Alert.alert("Error", "Failed to load profile. Please try again.");
        }
      } catch (error) {
        Alert.alert("Error", "Failed to load profile. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  // Handle logout
  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            const result = await signOut();
            if (result.success) {
              router.replace("/screens/signin");
            } else {
              Alert.alert("Error", "Failed to logout. Please try again.");
            }
          }
        }
      ]
    );
  };

  // Open edit modal
  const openEditModal = () => {
    setEditForm({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      bloodGroup: user?.bloodGroup || "",
      height: user?.height || "",
      weight: user?.weight || "",
      allergies: user?.allergies || "",
      location: user?.location || "", // Added location field
      additionalHealthInfo: user?.additionalHealthInfo || []
    });
    setEditModalVisible(true);
  };

  // Close edit modal
  const closeEditModal = () => {
    setEditModalVisible(false);
  };

  // Handle form input changes
  const handleInputChange = (field: string, value: string) => {
    setEditForm({
      ...editForm,
      [field]: value
    });
  };

  // Handle additional health info changes
  const handleAdditionalHealthInfoChange = (index: number, field: 'title' | 'value', value: string) => {
    const updatedInfo = [...editForm.additionalHealthInfo];
    updatedInfo[index] = { ...updatedInfo[index], [field]: value };
    setEditForm({
      ...editForm,
      additionalHealthInfo: updatedInfo
    });
  };

  // Add a new additional health info field
  const addAdditionalHealthInfoField = () => {
    setEditForm({
      ...editForm,
      additionalHealthInfo: [...editForm.additionalHealthInfo, { title: '', value: '' }]
    });
  };

  // Remove an additional health info field
  const removeAdditionalHealthInfoField = (index: number) => {
    const updatedInfo = [...editForm.additionalHealthInfo];
    updatedInfo.splice(index, 1);
    setEditForm({
      ...editForm,
      additionalHealthInfo: updatedInfo
    });
  };

  // Handle profile update
  const handleUpdateProfile = async () => {
    setUpdating(true);
    try {
      const result = await updateUserProfile(editForm);
      if (result.success) {
        setUser(result.user);
        setEditModalVisible(false);
        Alert.alert("Success", "Profile updated successfully!");
      } else {
        Alert.alert("Error", result.error || "Failed to update profile. Please try again.");
      }
    } catch (error) {
      Alert.alert("Error", "Failed to update profile. Please try again.");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50 justify-center items-center">
        <ActivityIndicator size="large" color="#0bb6b0" />
        <Text className="mt-4 text-gray-600">Loading profile...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1">
        {/* Header Section */}
        <LinearGradient
          colors={["#0d9488", "#11a094", "#14ac9f"]}
          className="px-5 py-8 rounded-b-3xl"
        >
          <View className="flex-row items-center justify-between mb-6">
            <Text className="text-white text-2xl font-bold">My Profile</Text>
            <TouchableOpacity className="bg-white/20 p-2 rounded-full" onPress={openEditModal}>
              <Edit3 size={20} color="white" />
            </TouchableOpacity>
          </View>

          <View className="items-center">
            {/* Avatar */}
            <View className="w-24 h-24 bg-white/20 rounded-full items-center justify-center mb-4">
              <User size={40} color="white" />
            </View>

            {/* User Info */}
            <Text className="text-white text-2xl font-bold">{user?.name || "User"}</Text>
            <Text className="text-white/80 mb-2">{user?.email || "No email provided"}</Text>

            <View className="flex-row items-center mt-2 flex-wrap justify-center">
              <Phone size={16} color="white" />
              <Text className="text-white/80 ml-2 mr-4">{user?.phone || "No phone provided"}</Text>
              <MapPin size={16} color="white" />
              <Text className="text-white/80 ml-2">{user?.location || "Location not provided"}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Health Overview */}
        <View className="px-5 mt-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-gray-900">Health Overview</Text>
            <TouchableOpacity onPress={() => setViewAllModalVisible(true)}>
              <Text className="text-teal-600 font-medium">View All</Text>
            </TouchableOpacity>
          </View>

          <View className="bg-white rounded-2xl p-4 shadow-sm">
            <View className="flex-row flex-wrap justify-between">
              {healthMetrics.slice(0, 4).map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <View key={index} className="w-[48%] mb-6">
                    <View className="flex-row items-center mb-2">
                      <View
                        className={`${metric.color} w-8 h-8 rounded-full items-center justify-center mr-2`}
                      >
                        <Icon size={16} color={metric.iconColor} />
                      </View>
                      <Text className="text-gray-500 text-sm">{metric.title}</Text>
                    </View>
                    <Text className="text-lg font-bold text-gray-900">{metric.value}</Text>
                  </View>
                );
              })}
            </View>
            
            {/* Additional Health Information Preview - Removed as per requirement */}
            {/* {user?.additionalHealthInfo && user.additionalHealthInfo.length > 0 && (
              <View className="mt-4 pt-4 border-t border-gray-200">
                <Text className="text-gray-700 font-medium mb-3">Additional Health Information</Text>
                {user.additionalHealthInfo.slice(0, 2).map((info: any, index: number) => (
                  <View key={index} className="mb-3">
                    <Text className="text-gray-500 text-sm">{info.title}</Text>
                    <Text className="text-gray-900 font-medium">{info.value}</Text>
                  </View>
                ))}
                {user.additionalHealthInfo.length > 2 && (
                  <Text className="text-teal-600 text-sm mt-2">+{user.additionalHealthInfo.length - 2} more items</Text>
                )}
              </View>
            )} */}
          </View>
        </View>

        {/* Health Conditions */}
        <View className="px-5 mt-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">Health Conditions</Text>
          <View className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {healthConditions.map((condition, index) => (
              <View
                key={index}
                className={`p-4 ${index !== healthConditions.length - 1 ? "border-b border-gray-100" : ""}`}
              >
                <View className="flex-row justify-between items-center">
                  <Text className="font-semibold text-gray-900">{condition.condition}</Text>
                  <View className="bg-green-100 px-3 py-1 rounded-full">
                    <Text className="text-green-700 text-xs font-semibold">{condition.status}</Text>
                  </View>
                </View>
                <Text className="text-gray-500 text-sm mt-1">{condition.date}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Activity */}
        <View className="px-5 mt-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">Recent Activity</Text>
          <View className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {recentActivity.map((activity, index) => (
              <TouchableOpacity
                key={activity.id}
                className={`p-4 flex-row items-center justify-between ${index !== recentActivity.length - 1 ? "border-b border-gray-100" : ""
                  }`}
              >
                <View className="flex-row items-center flex-1">
                  <View className="bg-blue-100 w-10 h-10 rounded-full items-center justify-center mr-3">
                    {activity.type === "appointment" && <Calendar size={20} color="#3b82f6" />}
                    {activity.type === "record" && <FileText size={20} color="#3b82f6" />}
                    {activity.type === "medication" && <Heart size={20} color="#3b82f6" />}
                  </View>
                  <View className="flex-1">
                    <Text className="font-medium text-gray-900">{activity.title}</Text>
                    <Text className="text-gray-500 text-sm">{activity.time}</Text>
                  </View>
                </View>
                <ChevronRight size={20} color="#9ca3af" />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Menu List */}
        <View className="px-5 mt-6 mb-6">
          <View className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <MenuItem
              icon={<FileText size={22} color="#0d9488" />}
              title="Medical Records"
              subtitle="View your medical history"
              onPress={() => router.push("/screens/records")}
            />
            <MenuItem
              icon={<Bell size={22} color="#0d9488" />}
              title="Notifications"
              subtitle="Manage your alerts"
              onPress={() => { }}
            />
            <MenuItem
              icon={<Heart size={22} color="#0d9488" />}
              title="Health Goals"
              subtitle="Set and track your goals"
              onPress={() => { }}
            />
            <MenuItem
              icon={<User size={22} color="#0d9488" />}
              title="Edit Profile"
              subtitle="Update your information"
              onPress={openEditModal}
            />
          </View>

          {/* Logout Button */}
          <TouchableOpacity
            className="mt-6 bg-teal-600 py-4 rounded-2xl mx-5"
            onPress={handleLogout}
          >
            <Text className="text-center text-white font-semibold text-base">
              Logout
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>

      {/* View All Health Information Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={viewAllModalVisible}
        onRequestClose={() => setViewAllModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white rounded-2xl p-6 w-11/12 max-w-md max-h-[80%]">
            <ScrollView showsVerticalScrollIndicator={false}>
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-xl font-bold text-gray-900">Health Overview</Text>
                <TouchableOpacity 
                  className="bg-gray-200 w-8 h-8 rounded-full items-center justify-center"
                  onPress={() => setViewAllModalVisible(false)}
                >
                  <Text className="text-gray-700 font-bold">✕</Text>
                </TouchableOpacity>
              </View>
              
              <View className="mb-6">
                <Text className="text-lg font-bold text-gray-900 mb-4">Basic Health Metrics</Text>
                <View className="flex-row flex-wrap justify-between">
                  {healthMetrics.map((metric, index) => {
                    const Icon = metric.icon;
                    return (
                      <View key={index} className="w-[48%] mb-6">
                        <View className="flex-row items-center mb-2">
                          <View
                            className={`${metric.color} w-8 h-8 rounded-full items-center justify-center mr-2`}
                          >
                            <Icon size={16} color={metric.iconColor} />
                          </View>
                          <Text className="text-gray-500 text-sm">{metric.title}</Text>
                        </View>
                        <Text className="text-lg font-bold text-gray-900">{metric.value}</Text>
                      </View>
                    );
                  })}
                </View>
              </View>
              
              {/* Additional Health Information */}
              {user?.additionalHealthInfo && user.additionalHealthInfo.length > 0 && (
                <View className="mt-4 pt-4 border-t border-gray-200">
                  <Text className="text-lg font-bold text-gray-900 mb-3">Additional Health Information</Text>
                  {user.additionalHealthInfo.map((info: any, index: number) => (
                    <View key={index} className="mb-4 border-b border-gray-100 pb-4">
                      <Text className="text-gray-700 font-medium text-base mb-1">{info.title}</Text>
                      <Text className="text-gray-900">{info.value}</Text>
                    </View>
                  ))}
                </View>
              )}
              
              <View className="mt-6">
                <TouchableOpacity
                  className="bg-teal-600 py-3 rounded-lg"
                  onPress={() => setViewAllModalVisible(false)}
                >
                  <Text className="text-center text-white font-semibold">Close</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Edit Profile Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={editModalVisible}
        onRequestClose={closeEditModal}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white rounded-2xl p-6 w-11/12 max-w-md">
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text className="text-xl font-bold text-gray-900 mb-4">Edit Profile</Text>
              
              <View className="mb-4">
                <Text className="text-gray-700 mb-2">Name</Text>
                <TextInput
                  className="border border-gray-300 rounded-lg p-3"
                  value={editForm.name}
                  onChangeText={(value) => handleInputChange("name", value)}
                  placeholder="Enter your name"
                />
              </View>
              
              <View className="mb-4">
                <Text className="text-gray-700 mb-2">Email</Text>
                <TextInput
                  className="border border-gray-300 rounded-lg p-3"
                  value={editForm.email}
                  onChangeText={(value) => handleInputChange("email", value)}
                  placeholder="Enter your email"
                  keyboardType="email-address"
                />
              </View>
              
              <View className="mb-4">
                <Text className="text-gray-700 mb-2">Phone</Text>
                <TextInput
                  className="border border-gray-300 rounded-lg p-3"
                  value={editForm.phone}
                  onChangeText={(value) => handleInputChange("phone", value)}
                  placeholder="Enter your phone number"
                  keyboardType="phone-pad"
                />
              </View>
              
              <View className="mb-4">
                <Text className="text-gray-700 mb-2">Location</Text>
                <TextInput
                  className="border border-gray-300 rounded-lg p-3"
                  value={editForm.location}
                  onChangeText={(value) => handleInputChange("location", value)}
                  placeholder="Enter your city/state"
                />
              </View>
              
              {/* Health Information Section */}
              <View className="mb-4">
                <Text className="text-lg font-bold text-gray-900 mb-2">Health Information</Text>
                
                <View className="mb-3">
                  <Text className="text-gray-700 mb-2">Blood Group</Text>
                  <TextInput
                    className="border border-gray-300 rounded-lg p-3"
                    value={editForm.bloodGroup}
                    onChangeText={(value) => handleInputChange("bloodGroup", value)}
                    placeholder="Enter your blood group"
                  />
                </View>
                
                <View className="mb-3">
                  <Text className="text-gray-700 mb-2">Height</Text>
                  <TextInput
                    className="border border-gray-300 rounded-lg p-3"
                    value={editForm.height}
                    onChangeText={(value) => handleInputChange("height", value)}
                    placeholder="Enter your height"
                  />
                </View>
                
                <View className="mb-3">
                  <Text className="text-gray-700 mb-2">Weight</Text>
                  <TextInput
                    className="border border-gray-300 rounded-lg p-3"
                    value={editForm.weight}
                    onChangeText={(value) => handleInputChange("weight", value)}
                    placeholder="Enter your weight"
                  />
                </View>
                
                <View className="mb-3">
                  <Text className="text-gray-700 mb-2">Allergies</Text>
                  <TextInput
                    className="border border-gray-300 rounded-lg p-3"
                    value={editForm.allergies}
                    onChangeText={(value) => handleInputChange("allergies", value)}
                    placeholder="List any allergies"
                  />
                </View>
                
                {/* Additional Health Information Section */}
                <View className="mt-6">
                  <View className="flex-row justify-between items-center mb-3">
                    <Text className="text-lg font-bold text-gray-900">Additional Health Information</Text>
                    <TouchableOpacity 
                      onPress={addAdditionalHealthInfoField}
                      className="flex-row items-center bg-blue-100 px-3 py-1 rounded-full"
                    >
                      <Plus size={16} color="#3b82f6" />
                      <Text className="text-blue-600 ml-1 font-medium">Add More</Text>
                    </TouchableOpacity>
                  </View>
                  
                  {editForm.additionalHealthInfo.map((info, index) => (
                    <View key={index} className="mb-4 border border-gray-200 rounded-lg p-3">
                      <View className="flex-row justify-between items-center mb-2">
                        <Text className="text-gray-700 font-medium">Health Detail #{index + 1}</Text>
                        <TouchableOpacity onPress={() => removeAdditionalHealthInfoField(index)}>
                          <Text className="text-red-500 font-medium">Remove</Text>
                        </TouchableOpacity>
                      </View>
                      
                      <View className="mb-2">
                        <Text className="text-gray-700 mb-1">Title</Text>
                        <TextInput
                          className="border border-gray-300 rounded-lg p-2"
                          value={info.title}
                          onChangeText={(value) => handleAdditionalHealthInfoChange(index, 'title', value)}
                          placeholder="e.g., Blood Pressure, Cholesterol, etc."
                        />
                      </View>
                      
                      <View>
                        <Text className="text-gray-700 mb-1">Value</Text>
                        <TextInput
                          className="border border-gray-300 rounded-lg p-2"
                          value={info.value}
                          onChangeText={(value) => handleAdditionalHealthInfoChange(index, 'value', value)}
                          placeholder="Enter the value"
                        />
                      </View>
                    </View>
                  ))}
                  
                  {editForm.additionalHealthInfo.length === 0 && (
                    <Text className="text-gray-500 italic">No additional health information added yet.</Text>
                  )}
                </View>
              </View>
              
              <View className="flex-row justify-end mt-4">
                <TouchableOpacity
                  className="px-4 py-2 rounded-lg mr-2"
                  onPress={closeEditModal}
                  disabled={updating}
                >
                  <Text className="text-gray-600 font-medium">Cancel</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  className="bg-[#0bb6b0] px-4 py-2 rounded-lg"
                  onPress={handleUpdateProfile}
                  disabled={updating}
                >
                  {updating ? (
                    <ActivityIndicator size="small" color="white" />
                  ) : (
                    <Text className="text-white font-medium">Save</Text>
                  )}
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

/* Reusable Menu Item Component */
const MenuItem = ({
  icon,
  title,
  subtitle,
  onPress,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  onPress?: () => void;
}) => {
  return (
    <TouchableOpacity className="flex-row items-center p-4" onPress={onPress}>
      <View className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center mr-3">
        {icon}
      </View>
      <View className="flex-1">
        <Text className="text-base font-medium text-gray-900">{title}</Text>
        <Text className="text-gray-500 text-sm">{subtitle}</Text>
      </View>
      <ChevronRight size={20} color="#adb5bd" />
    </TouchableOpacity>
  );
};