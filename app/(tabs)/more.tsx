import { useRouter } from 'expo-router';
import {
  Bell,
  ChevronRight,
  Heart,
  HelpCircle,
  MessageCircle,
  Lock,
  Mail,
  Settings,
  Share2,
  Shield,
  Star
} from 'lucide-react-native';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface MenuItem {
  id: number;
  title: string;
  icon: any;
  screen: string;
  badge?: string;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

export default function More() {
  const router = useRouter();

  const menuSections: MenuSection[] = [
    {
      title: 'Health Records',
      items: [
        { id: 13, title: 'Report Analysis', icon: Heart, screen: 'screens/reportAnalysis', badge: undefined },
        { id: 14, title: 'My Records', icon: MessageCircle, screen: 'screens/records', badge: undefined },
      ]
    },
    {
      title: 'Support',
      items: [
        { id: 1, title: 'FAQ', icon: HelpCircle, screen: 'screens/faq', badge: undefined },
        { id: 2, title: 'Contact Us', icon: Mail, screen: 'screens/contact', badge: undefined },
        { id: 3, title: 'Medical Assistant', icon: MessageCircle, screen: 'screens/chat', badge: undefined },
      ]
    },
    {
      title: 'About',
      items: [
        // { id: 4, title: 'Our Services', icon: Briefcase, screen: 'screens/service' },
        // { id: 5, title: 'About Us', icon: FileText, screen: 'screens/meds' },
        { id: 6, title: 'Terms & Conditions', icon: Shield, screen: 'screens/meds', badge: undefined },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { id: 7, title: 'Settings', icon: Settings, screen: 'screens/meds', badge: undefined },
        { id: 8, title: 'Notifications', icon: Bell, screen: 'screens/meds', badge: undefined },
        { id: 9, title: 'Privacy Policy', icon: Lock, screen: 'screens/meds', badge: undefined },
      ]
    },
    {
      title: 'More',
      items: [
        { id: 10, title: 'Rate Us', icon: Star, screen: 'screens/meds', badge: undefined },
        { id: 11, title: 'Share App', icon: Share2, screen: 'screens/meds', badge: undefined },
        { id: 12, title: 'Favorites', icon: Heart, screen: 'screens/meds', badge: undefined },
      ]
    }
  ];

  const handlePress = (item: MenuItem) => {
    if (item.screen) {
      router.push(`/${item.screen}` as any);
    }
  };

  return (
    <View className="flex-1 bg-gray-50">
      <SafeAreaView>

        <View className="bg-teal-600 px-5 py-8">
          <Text className="text-white text-3xl font-bold">More</Text>
          <Text className="text-blue-100 text-sm mt-1">Explore more options</Text>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 90 }} className="px-4 py-6 space-y-6">

          {menuSections.map((section, sectionIndex) => (
            <View key={sectionIndex}>

              <View className="px-1 mb-2">
                <Text className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  {section.title}
                </Text>
              </View>

              <View className="bg-white rounded-xl shadow-sm overflow-hidden">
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
                      <View className="flex-row items-center space-x-3">
                        <View className="w-10 h-10 rounded-full bg-blue-50 items-center justify-center">
                          <Icon size={20} color="#2563eb" />
                        </View>
                        <Text className="text-gray-800 font-medium">{item.title}</Text>
                      </View>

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

          <View className="pb-8 pt-2 items-center">
            <Text className="text-gray-500 text-sm">Version 1.0.0</Text>
            <Text className="text-gray-400 text-xs mt-1">© 2025 Aarogyam</Text>
          </View>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}