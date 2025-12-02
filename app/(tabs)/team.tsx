import React, { memo } from "react";
import {
  Image,
  ImageBackground,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/* ============================= TEAM CARD ============================= */

type TeamMemberProps = {
  name: string;
  role: string;
  img: any;
};

const TeamCard = memo(({ name, role, img }: TeamMemberProps) => {
  const { width: screenWidth } = useWindowDimensions();
  const isTablet = screenWidth >= 768;
  const cardWidth = isTablet ? 300 : 280;
  const imageSize = isTablet ? 80 : 70;
  const fontSize = isTablet ? 18 : 16;
  const roleSize = isTablet ? 14 : 12;

  return (
    <View
      className="bg-white rounded-3xl p-5 mb-5 mx-4 flex-row items-center"
      style={{
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
      }}
    >
      <Image
        source={img}
        className="rounded-full mr-5"
        style={{
          width: imageSize,
          height: imageSize,
          resizeMode: "cover",
        }}
      />

      <View className="flex-1">
        <Text
          className="font-semibold text-gray-900"
          style={{ fontSize }}
          numberOfLines={2}
        >
          {name}
        </Text>
        <Text
          className="text-gray-500 mt-1"
          style={{ fontSize: roleSize }}
          numberOfLines={2}
        >
          {role}
        </Text>
      </View>
    </View>
  );
});

/* ========================= iOS 17 FOUNDER CARD ========================= */

const FounderCard = memo(({ name, role, img }) => {
  const { width } = useWindowDimensions();
  const imageSize = Math.min(width * 0.22, 96);
  const fontSize = width < 380 ? 16 : 20;
  const roleSize = width < 380 ? 13 : 16;

  return (
    <View
      className="bg-white rounded-3xl p-5 mb-5 mx-4 flex-row items-center"
      style={{
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
      }}
    >
      <Image
        source={img}
        className="rounded-full mr-5"
        style={{
          width: imageSize,
          height: imageSize,
          resizeMode: "cover",
        }}
      />

      <View className="flex-1">
        <Text
          className="font-semibold text-gray-900"
          style={{ fontSize }}
          numberOfLines={2}
        >
          {name}
        </Text>
        <Text
          className="text-gray-500 mt-1"
          style={{ fontSize: roleSize }}
          numberOfLines={2}
        >
          {role}
        </Text>
      </View>
    </View>
  );
});

/* =============================== DATA =============================== */

const TEAM_MEMBERS = [
  {
    name: "Haider Ali",
    role: "Vice President of Growth and Strategy",
    img: require("../../assets/images/Haider_Ali.png"),
  },
  {
    name: "Dr. Swati Singh",
    role: "Chief Nutritionist",
    img: require("../../assets/images/Swati_Singh.jpg"),
  },
  {
    name: "Bhavana Pant",
    role: "Head - Corporate Business",
    img: require("../../assets/images/doctor.jpg"),
  },
  {
    name: "Dr. Aastha Raina",
    role: "Chief Mental Expert",
    img: require("../../assets/images/Aastha.png"),
  },
  {
    name: "Mohd. Wasim Saifi",
    role: "Manager of Brand & Digital",
    img: require("../../assets/images/Waseem_Sir.png"),
  },
  {
    name: "Prabhneet Kaur",
    role: "Lead Patient Experience",
    img: require("../../assets/images/doctor.jpg"),
  },
];

const FOUNDERS = [
  {
    name: "Dr. Manoj Agarwal",
    role: "CEO & Founder",
    img: require("../../assets/images/Manoj_Agarwal.jpg"),
  },
  {
    name: "Dr. Varsha Agarwal",
    role: "Co-founder",
    img: require("../../assets/images/Varsha_Agarwal.jpg"),
  },
  {
    name: "Saurabh Mukim",
    role: "Co-founder & CTO",
    img: require("../../assets/images/doctor.jpg"),
  },
];

/* =============================== MAIN =============================== */

export default function Team() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ---------- Header Background ----------- */}
        <ImageBackground
          source={require("../../assets/images/team.png")}
          resizeMode="cover"
          className="w-full h-80 justify-center items-center"
          imageStyle={{ opacity: 0.8 }}
        >
          <View className="bg-black/50 px-6 py-3 rounded-2xl mx-9 mt-32">
            <Text className="text-3xl font-extrabold text-white text-center">
              Our Team
            </Text>
            <Text className="text-sm text-gray-200 text-center mt-3 leading-5">
              A diverse and dedicated team combining scientific expertise with
              real-world healthcare experience.
            </Text>
          </View>
        </ImageBackground>

        {/* ---------- Team Members ---------- */}
        <View className="px-5 mt-6">
          <Text className="text-2xl font-bold text-gray-900 mb-1">
            Our Team
          </Text>
          <Text className="text-gray-600 mb-4">
            Inspired by leaders in science and industry
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="pb-2"
            contentContainerStyle={{ paddingRight: 20 }}
          >
            {TEAM_MEMBERS.map((m) => (
              <TeamCard key={m.name} {...m} />
            ))}
          </ScrollView>
        </View>

        {/* ---------- Founders Section ---------- */}
        <View className="px-5 mt-2 mb-10">
          <Text className="text-2xl font-bold text-gray-900 text-center mb-6">
            Our Visionary Founders
          </Text>

          {FOUNDERS.map((f) => (
            <FounderCard key={f.name} {...f} />
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
