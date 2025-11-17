import { useRouter } from 'expo-router';
import {
    Bell,
    BookOpen,
    Briefcase,
    Calendar,
    ChevronRight,
    Clock,
    FileText,
    Headphones,
    Heart,
    HelpCircle,
    Info,
    Lock,
    Mail,
    Phone,
    Settings,
    Share2,
    Shield,
    Star,
    Users
} from 'lucide-react-native';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Define the type for menu items
interface MenuItem {
  id: number;
  title: string;
  icon: React.ComponentType<any>;
  screen: string;
  badge?: string;
}

export default function More() {
  const router = useRouter();
  
  const menuSections = [
    {
      title: 'Health Services',
      items: [
        { id: 1, title: 'My Appointments', icon: Calendar, screen: 'Appointments' },
        { id: 2, title: 'Health Packages', icon: Briefcase, screen: 'HealthPackages' },
        { id: 3, title: 'Lab Tests', icon: FileText, screen: 'LabTests' },
        { id: 4, title: 'Medicine Orders', icon: Heart, screen: 'Medicines' },
      ]
    },
    {
      title: 'Support',
      items: [
        { id: 5, title: 'Help Center', icon: HelpCircle, screen: 'HelpCenter' },
        { id: 6, title: 'Contact Us', icon: Phone, screen: 'ContactUs' },
        { id: 7, title: 'FAQ', icon: Info, screen: 'FAQ' },
        { id: 8, title: 'Emergency Contacts', icon: Headphones, screen: 'Emergency' },
      ]
    },
    {
      title: 'Account',
      items: [
        { id: 9, title: 'Settings', icon: Settings, screen: 'Settings' },
        { id: 10, title: 'Notifications', icon: Bell, screen: 'Notifications', badge: '3' },
        { id: 11, title: 'Privacy Policy', icon: Lock, screen: 'Privacy' },
        { id: 12, title: 'Terms & Conditions', icon: Shield, screen: 'Terms' },
      ]
    },
    {
      title: 'Community',
      items: [
        { id: 13, title: 'Health Blog', icon: BookOpen, screen: 'Blog' },
        { id: 14, title: 'Our Team', icon: Users, screen: 'Team' },
        { id: 15, title: 'Rate Us', icon: Star, screen: 'RateUs' },
        { id: 16, title: 'Share App', icon: Share2, screen: 'Share' },
      ]
    }
  ];

  const handlePress = (item: MenuItem) => {
    console.log(`Navigating to ${item.title} (${item.screen})`);
    
    // Navigate to specific screens
    switch(item.screen) {
      case 'Appointments':
        router.push('/(tabs)/appointment');
        break;
      case 'Team':
        router.push('/screens/team');
        break;
      case 'HealthPackages':
        router.push('/screens/healthPackages');
        break;
      case 'LabTests':
        router.push('/screens/labTests');
        break;
      case 'Medicines':
        router.push('/screens/medicines');
        break;
      case 'HelpCenter':
        router.push('/screens/helpCenter');
        break;
      case 'ContactUs':
        router.push('/screens/contactUs');
        break;
      case 'FAQ':
        router.push('/screens/faq');
        break;
      case 'Emergency':
        router.push('/screens/emergency');
        break;
      case 'Settings':
        router.push('/screens/settings');
        break;
      case 'Notifications':
        router.push('/screens/notifications');
        break;
      case 'Privacy':
        router.push('/screens/privacy');
        break;
      case 'Terms':
        router.push('/screens/terms');
        break;
      case 'Blog':
        router.push('/screens/blog');
        break;
      case 'RateUs':
        router.push('/screens/rateUs');
        break;
      case 'Share':
        router.push('/screens/share');
        break;
      default:
        console.log(`No navigation defined for ${item.screen}`);
    }
  };

  return (
    <View className="flex-1 bg-gray-50">
      <SafeAreaView className="flex-1">
        {/* Header */}
        <View className="bg-teal-600 px-5 py-8 rounded-b-3xl">
          <Text className="text-white text-2xl font-bold">More</Text>
          <Text className="text-teal-100 text-sm mt-1">Explore more healthcare options</Text>
        </View>

        <ScrollView 
          contentContainerStyle={{ paddingBottom: 90 }} 
          className="px-4 py-6 space-y-6"
        >
          {menuSections.map((section, sectionIndex) => (
            <View key={sectionIndex}>
              {/* Section Title */}
              <View className="px-1 mb-3">
                <Text className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  {section.title}
                </Text>
              </View>

              {/* Section Items */}
              <View className="bg-white rounded-2xl shadow-sm overflow-hidden">
                {section.items.map((item, itemIndex) => {
                  const Icon = item.icon;

                  return (
                    <TouchableOpacity
                      key={item.id}
                      onPress={() => handlePress(item)}
                      className={`w-full flex-row items-center justify-between p-4 
                        ${itemIndex !== section.items.length - 1 ? "border-b border-gray-100" : ""}
                      `}
                    >
                      {/* Left side */}
                      <View className="flex-row items-center space-x-3">
                        <View className="w-10 h-10 rounded-full bg-teal-50 items-center justify-center">
                          <Icon size={20} color="#0f766e" />
                        </View>
                        <Text className="text-gray-800 font-medium">{item.title}</Text>
                      </View>

                      {/* Right side */}
                      <View className="flex-row items-center space-x-2">
                        {item.badge && (
                          <View className="bg-red-500 px-2 py-0.5 rounded-full">
                            <Text className="text-white text-xs font-bold">{item.badge}</Text>
                          </View>
                        )}
                        <ChevronRight size={20} color="#9ca3af" />
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          ))}

          {/* Contact Card */}
          <View className="bg-white rounded-2xl p-5 shadow-sm">
            <Text className="text-lg font-bold text-gray-900 mb-3">Need Help?</Text>
            <Text className="text-gray-600 mb-4">
              Our healthcare support team is available 24/7 to assist you with any questions or concerns.
            </Text>
            
            <View className="flex-row items-center mb-3">
              <Phone size={18} color="#0f766e" />
              <Text className="text-gray-700 ml-2">+91 9876543210</Text>
            </View>
            
            <View className="flex-row items-center mb-3">
              <Mail size={18} color="#0f766e" />
              <Text className="text-gray-700 ml-2">support@aarogyam.com</Text>
            </View>
            
            <View className="flex-row items-center">
              <Clock size={18} color="#0f766e" />
              <Text className="text-gray-700 ml-2">24/7 Support Available</Text>
            </View>
            
            <TouchableOpacity 
              className="bg-teal-600 py-3 rounded-xl mt-4"
              onPress={() => router.push('/screens/contactUs')}
            >
              <Text className="text-center text-white font-semibold">Contact Support</Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View className="pb-8 pt-2 items-center">
            <Text className="text-gray-500 text-sm">Version 1.0.0</Text>
            <Text className="text-gray-400 text-xs mt-1">© 2025 Aarogyam Healthcare</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}