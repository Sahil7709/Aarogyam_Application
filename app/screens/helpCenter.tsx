import { useRouter } from "expo-router";
import { ChevronRight, Mail, Phone, X } from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HelpCenter() {
  const router = useRouter();
  const [expandedCategory, setExpandedCategory] = useState(null);

  const helpCategories = [
    {
      id: 1,
      title: "Account & Profile",
      icon: "👤",
      faqs: [
        {
          question: "How do I update my profile information?",
          answer: "You can update your profile information by going to the Profile tab and tapping on the Edit button. You can update your personal details, contact information, and emergency contacts."
        },
        {
          question: "How do I change my password?",
          answer: "To change your password, go to Profile > Settings > Security > Change Password. Enter your current password and then set a new password."
        },
        {
          question: "Can I delete my account?",
          answer: "Yes, you can delete your account by going to Profile > Settings > Account > Delete Account. Please note that this action is irreversible and all your data will be permanently deleted."
        }
      ]
    },
    {
      id: 2,
      title: "Appointments",
      icon: "📅",
      faqs: [
        {
          question: "How do I book an appointment?",
          answer: "To book an appointment, go to the Appointments tab and tap on 'Book Appointment'. Select a doctor, choose your preferred date and time, and confirm your booking."
        },
        {
          question: "Can I reschedule my appointment?",
          answer: "Yes, you can reschedule your appointment by going to Appointments > Upcoming Appointments, selecting the appointment, and tapping on 'Reschedule'."
        },
        {
          question: "What is the cancellation policy?",
          answer: "You can cancel your appointment up to 2 hours before the scheduled time for a full refund. Cancellations made after this time may incur a fee."
        }
      ]
    },
    {
      id: 3,
      title: "Medical Records",
      icon: "📄",
      faqs: [
        {
          question: "How do I access my medical records?",
          answer: "Your medical records are available in the Records tab. You can view lab reports, prescriptions, and consultation notes here."
        },
        {
          question: "Can I share my records with another doctor?",
          answer: "Yes, you can share your records by selecting the record and tapping on the Share button. You can share via email, messaging apps, or generate a shareable link."
        },
        {
          question: "How do I upload a new record?",
          answer: "To upload a new record, go to Records > Add Record and select the type of record you want to upload. You can upload images, PDFs, or fill in the details manually."
        }
      ]
    },
    {
      id: 4,
      title: "Payments",
      icon: "💳",
      faqs: [
        {
          question: "What payment methods are accepted?",
          answer: "We accept all major credit cards, debit cards, UPI, and digital wallets like Paytm, Google Pay, and PhonePe."
        },
        {
          question: "Can I get a refund?",
          answer: "Refunds are processed according to our refund policy. For appointment cancellations, refunds are processed within 5-7 business days."
        },
        {
          question: "Is my payment information secure?",
          answer: "Yes, all payment transactions are encrypted and processed through secure payment gateways. We do not store your payment information on our servers."
        }
      ]
    }
  ];

  const toggleCategory = (id) => {
    setExpandedCategory(expandedCategory === id ? null : id);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mt-4 mb-6">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Help Center</Text>
            <Text className="text-gray-500">How can we help you today?</Text>
          </View>
          <TouchableOpacity 
            className="bg-white p-3 rounded-full shadow-sm"
            onPress={() => router.back()}
          >
            <X size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="bg-white rounded-xl px-4 py-3 mb-6 shadow-sm">
          <Text className="text-gray-500">Search for help...</Text>
        </View>

        {/* Help Categories */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">Frequently Asked Questions</Text>
          
          {helpCategories.map((category) => (
            <View key={category.id} className="mb-3">
              <TouchableOpacity
                className="bg-white rounded-2xl p-4 flex-row items-center shadow-sm"
                onPress={() => toggleCategory(category.id)}
              >
                <Text className="text-2xl mr-3">{category.icon}</Text>
                <Text className="flex-1 font-semibold text-gray-900">{category.title}</Text>
                <ChevronRight 
                  size={20} 
                  color="#9ca3af" 
                  style={{ transform: [{ rotate: expandedCategory === category.id ? '90deg' : '0deg' }] }}
                />
              </TouchableOpacity>
              
              {expandedCategory === category.id && (
                <View className="bg-gray-50 rounded-b-2xl p-4 mt-1">
                  {category.faqs.map((faq, index) => (
                    <View key={index} className="mb-4">
                      <Text className="font-bold text-gray-900 mb-2">{faq.question}</Text>
                      <Text className="text-gray-600">{faq.answer}</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Contact Support */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">Contact Support</Text>
          
          <View className="bg-white rounded-2xl p-5 shadow-sm">
            <Text className="text-gray-600 mb-4">
              Can't find what you're looking for? Our support team is here to help.
            </Text>
            
            <View className="flex-row mb-4">
              <View className="bg-teal-100 w-12 h-12 rounded-full items-center justify-center mr-3">
                <Phone size={20} color="#0d9488" />
              </View>
              <View className="flex-1">
                <Text className="font-medium text-gray-900">Call Us</Text>
                <Text className="text-gray-500">+91 9876543210</Text>
                <Text className="text-gray-400 text-sm">Mon-Sat, 9AM-8PM</Text>
              </View>
            </View>
            
            <View className="flex-row">
              <View className="bg-teal-100 w-12 h-12 rounded-full items-center justify-center mr-3">
                <Mail size={20} color="#0d9488" />
              </View>
              <View className="flex-1">
                <Text className="font-medium text-gray-900">Email Us</Text>
                <Text className="text-gray-500">support@aarogyam.com</Text>
                <Text className="text-gray-400 text-sm">We reply within 24 hours</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Feedback */}
        <TouchableOpacity className="bg-white rounded-2xl p-5 mb-6 shadow-sm">
          <Text className="text-lg font-bold text-gray-900 mb-2">Send Feedback</Text>
          <Text className="text-gray-600">
            Help us improve your experience by sharing your feedback
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}