import { useRouter } from "expo-router";
import { Clock, Filter, MapPin, Search, Star, User2 } from "lucide-react-native";
import React, { memo, useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Doctor {
  id: number;
  name: string;
  role: string;
  hospital: string;
  location: string;
  rating: number;
  reviews: number;
  exp: string;
  available: boolean;
  fee: number;
  nextAvailable: string;
  specialties: string[];
}

interface DoctorCardProps {
  doc: Doctor;
  cardWidth: number;
}

const DoctorCard = memo(({ doc, cardWidth }: DoctorCardProps) => {
  const router = useRouter();
  
  return (
    <View
      style={[
        {
          width: cardWidth,
          backgroundColor: "white",
          borderRadius: 16,
          padding: 16,
          marginBottom: 16,
          shadowColor: "#000",
          shadowOpacity: 0.05,
          shadowRadius: 6,
          shadowOffset: { width: 0, height: 2 },
          elevation: 2,
        },
      ]}
    >
      {/* Top Row */}
      <View className="flex-row items-center">
        {/* Icon Avatar */}
        <View className="bg-teal-500 w-14 h-14 rounded-full items-center justify-center">
          <User2 color="white" size={24} />
        </View>

        {/* Info */}
        <View className="ml-4 flex-1">
          <Text className="text-lg font-bold text-gray-900">{doc.name}</Text>
          <View className="flex-row items-center mt-1">
            <Text className="text-gray-600">{doc.role}</Text>
            <Text className="text-gray-400 mx-2">•</Text>
            <Text className="text-gray-600">{doc.hospital}</Text>
          </View>
          <View className="flex-row items-center mt-1">
            <MapPin size={14} color="#9ca3af" />
            <Text className="text-gray-500 text-sm ml-1">{doc.location}</Text>
          </View>
        </View>

        {/* Availability */}
        {doc.available && (
          <View className="bg-green-100 px-3 py-1 rounded-full">
            <Text className="text-green-600 text-xs font-medium">Available</Text>
          </View>
        )}
      </View>

      {/* Rating + Experience */}
      <View className="flex-row items-center mt-3">
        <Star size={16} color="#f1c40f" fill="#f1c40f" />
        <Text className="ml-1 text-gray-700 font-medium">{doc.rating}</Text>
        <Text className="ml-2 text-gray-500">({doc.reviews} reviews)</Text>
        <Text className="ml-3 text-gray-500">•</Text>
        <Text className="ml-3 text-gray-500">{doc.exp} exp</Text>
      </View>

      {/* Specialties */}
      <View className="flex-row flex-wrap mt-3">
        {doc.specialties.map((specialty: string, index: number) => (
          <View key={index} className="bg-blue-50 px-2 py-1 rounded-md mr-2 mb-2">
            <Text className="text-blue-600 text-xs">{specialty}</Text>
          </View>
        ))}
      </View>

      {/* Consultation Info */}
      <View className="flex-row justify-between items-center mt-4 pt-3 border-t border-gray-100">
        <View>
          <Text className="text-gray-500 text-sm">Consultation Fee</Text>
          <Text className="text-lg font-bold text-gray-900">₹{doc.fee}</Text>
        </View>
        <View>
          <Text className="text-gray-500 text-sm">Next Available</Text>
          <View className="flex-row items-center">
            <Clock size={14} color="#9ca3af" />
            <Text className="text-gray-700 text-sm ml-1">{doc.nextAvailable}</Text>
          </View>
        </View>
      </View>

      {/* Button */}
      <TouchableOpacity 
        className="bg-teal-500 py-3 rounded-xl mt-4"
        onPress={() => router.push("/(tabs)/appointment")}
      >
        <Text className="text-center text-white font-semibold">
          Book Appointment
        </Text>
      </TouchableOpacity>
    </View>
  );
});

export default function Doctors() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const cardWidth = width - 32; // responsive padding
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const specialties = ["All", "Cardiologist", "General Physician", "Pediatrician", "Orthopedic", "Dermatologist"];

  const doctors: Doctor[] = [
    { 
      id: 1, 
      name: "Dr. Priya Sharma", 
      role: "Cardiologist", 
      hospital: "Apollo Hospitals",
      location: "New Delhi",
      rating: 4.8, 
      reviews: 124,
      exp: "15 years", 
      available: true,
      fee: 800,
      nextAvailable: "Today, 6:00 PM",
      specialties: ["Heart Care", "BP Management", "Cholesterol"]
    },
    { 
      id: 2, 
      name: "Dr. Rajesh Kumar", 
      role: "General Physician", 
      hospital: "Fortis Hospital",
      location: "Gurgaon",
      rating: 4.7, 
      reviews: 98,
      exp: "12 years", 
      available: true,
      fee: 500,
      nextAvailable: "Tomorrow, 10:00 AM",
      specialties: ["General Checkup", "Diabetes", "Thyroid"]
    },
    { 
      id: 3, 
      name: "Dr. Meera Patel", 
      role: "Pediatrician", 
      hospital: "Max Healthcare",
      location: "Noida",
      rating: 4.9, 
      reviews: 156,
      exp: "10 years", 
      available: true,
      fee: 700,
      nextAvailable: "Today, 4:00 PM",
      specialties: ["Child Care", "Vaccination", "Growth Assessment"]
    },
    { 
      id: 4, 
      name: "Dr. Arjun Singh", 
      role: "Orthopedic", 
      hospital: "AIIMS",
      location: "New Delhi",
      rating: 4.6, 
      reviews: 87,
      exp: "18 years", 
      available: false,
      fee: 1200,
      nextAvailable: "2 days",
      specialties: ["Joint Pain", "Fracture", "Sports Injury"]
    },
  ];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doctor.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = selectedSpecialty === "All" || doctor.role === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1 px-4 pt-6">
        {/* Header */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-gray-900 mb-2">Find Doctors</Text>
          <Text className="text-gray-600">Book appointments with top specialists</Text>
        </View>

        {/* Search and Filter */}
        <View className="mb-4">
          <View className="flex-row items-center bg-white rounded-xl px-4 py-3 mb-3 shadow-sm">
            <Search size={20} color="#9ca3af" />
            <TextInput
              placeholder="Search doctors, specialties..."
              placeholderTextColor="#9ca3af"
              className="ml-2 flex-1 text-gray-700"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <TouchableOpacity onPress={() => setShowFilters(!showFilters)}>
              <Filter size={20} color="#9ca3af" />
            </TouchableOpacity>
          </View>

          {/* Specialty Filters */}
          {showFilters && (
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              className="py-2"
            >
              {specialties.map((specialty: string, index: number) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSelectedSpecialty(specialty)}
                  className={`px-4 py-2 rounded-full mr-2 ${
                    selectedSpecialty === specialty 
                      ? "bg-teal-500" 
                      : "bg-white border border-gray-200"
                  }`}
                >
                  <Text 
                    className={`${
                      selectedSpecialty === specialty 
                        ? "text-white" 
                        : "text-gray-700"
                    }`}
                  >
                    {specialty}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>

        {/* Doctors List */}
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text className="text-gray-500 mb-2">
            {filteredDoctors.length} {filteredDoctors.length === 1 ? "doctor" : "doctors"} found
          </Text>
          {filteredDoctors.map((doc, index) => (
            <DoctorCard key={index} doc={doc} cardWidth={cardWidth} />
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}