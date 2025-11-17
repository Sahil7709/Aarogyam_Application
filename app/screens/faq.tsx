import { useRouter } from "expo-router";
import { ChevronRight, X } from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FAQ() {
  const router = useRouter();
  const [expandedCategory, setExpandedCategory] = useState(null);

  const faqCategories = [
    {
      id: 1,
      title: "General Questions",
      icon: "❓",
      faqs: [
        {
          question: "What is Aarogyam?",
          answer: "Aarogyam is a comprehensive healthcare platform that connects patients with qualified doctors and provides a range of healthcare services including appointments, medical records management, health tracking, and more."
        },
        {
          question: "Is Aarogyam available in my city?",
          answer: "Aarogyam is available in major cities across India. We are continuously expanding our network of doctors and healthcare facilities. You can check availability in your area by searching for doctors in the app."
        },
        {
          question: "How do I download the Aarogyam app?",
          answer: "You can download the Aarogyam app from the Google Play Store for Android devices or the App Store for iOS devices. Search for 'Aarogyam Healthcare' and install the app."
        }
      ]
    },
    {
      id: 2,
      title: "Account & Registration",
      icon: "👤",
      faqs: [
        {
          question: "How do I create an account?",
          answer: "To create an account, open the Aarogyam app and tap on 'Sign Up'. Enter your email address, create a password, and verify your email. You can also sign up using your Google or Facebook account."
        },
        {
          question: "What information do I need to provide during registration?",
          answer: "During registration, you'll need to provide your full name, email address, phone number, and create a password. Additional information like date of birth and gender will be requested later for your health profile."
        },
        {
          question: "Can I use the app without creating an account?",
          answer: "Some features of the app are available without an account, such as browsing doctors and health information. However, to book appointments, access medical records, or use personalized features, you'll need to create an account."
        }
      ]
    },
    {
      id: 3,
      title: "Appointments",
      icon: "📅",
      faqs: [
        {
          question: "How far in advance can I book an appointment?",
          answer: "You can typically book appointments up to 2 weeks in advance, depending on the doctor's availability. Some doctors may allow booking further in advance."
        },
        {
          question: "Can I cancel or reschedule my appointment?",
          answer: "Yes, you can cancel or reschedule your appointment through the app. Go to 'My Appointments', select the appointment, and choose 'Cancel' or 'Reschedule'. Please note that cancellation policies may vary by doctor."
        },
        {
          question: "What happens if I'm late for my appointment?",
          answer: "If you're running late, please contact the doctor's office directly. Most doctors allow a 10-15 minute grace period. If you're more than 15 minutes late, the appointment may be rescheduled or canceled."
        }
      ]
    },
    {
      id: 4,
      title: "Payments & Billing",
      icon: "💳",
      faqs: [
        {
          question: "What payment methods are accepted?",
          answer: "We accept all major credit cards, debit cards, UPI, and digital wallets like Paytm, Google Pay, and PhonePe. Payment is processed at the time of booking."
        },
        {
          question: "Can I get a refund for my appointment?",
          answer: "Refunds are available for appointments canceled at least 2 hours before the scheduled time. Refunds are processed to the original payment method within 5-7 business days."
        },
        {
          question: "Will I receive a receipt for my payment?",
          answer: "Yes, you'll receive an email receipt immediately after payment. You can also access and download receipts from the 'My Appointments' section in the app."
        }
      ]
    },
    {
      id: 5,
      title: "Medical Records",
      icon: "📄",
      faqs: [
        {
          question: "How secure is my medical information?",
          answer: "Your medical information is stored securely using industry-standard encryption. We comply with all healthcare privacy regulations and never share your data without your explicit consent."
        },
        {
          question: "Can I share my medical records with other doctors?",
          answer: "Yes, you can easily share your medical records with other healthcare providers. Select the record you want to share and use the 'Share' option to send it via email, messaging apps, or generate a secure link."
        },
        {
          question: "How long are my medical records stored?",
          answer: "Your medical records are stored indefinitely in your account. You can delete specific records at any time, but we recommend keeping them for your healthcare history."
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
            <Text className="text-2xl font-bold text-gray-900">Frequently Asked Questions</Text>
            <Text className="text-gray-500">Find answers to common questions</Text>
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
          <Text className="text-gray-500">Search FAQs...</Text>
        </View>

        {/* FAQ Categories */}
        <View className="mb-6">
          {faqCategories.map((category) => (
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

        {/* Still Need Help */}
        <View className="bg-white rounded-2xl p-5 mb-6 shadow-sm">
          <Text className="text-lg font-bold text-gray-900 mb-2">Still Need Help?</Text>
          <Text className="text-gray-600 mb-4">
            Can't find the answer you're looking for? Our support team is here to help.
          </Text>
          
          <TouchableOpacity className="bg-teal-500 py-3 rounded-xl mb-3">
            <Text className="text-center text-white font-semibold">Contact Support</Text>
          </TouchableOpacity>
          
          <TouchableOpacity>
            <Text className="text-teal-500 text-center font-medium">Visit Help Center</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}