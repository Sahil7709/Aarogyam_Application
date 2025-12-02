import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { isAuthenticated } from "../utils/twilioAuth";

function isTablet() {
  const { width, height } = Dimensions.get("window");
  return Math.min(width, height) >= 600;
}

function widthPercentage(percent: number) {
  const { width } = Dimensions.get("window");
  return (width * percent) / 100;
}

function heightPercentage(percent: number) {
  const { height } = Dimensions.get("window");
  return (height * percent) / 100;
}

export default function Onboarding() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isTabletDevice = isTablet();
  const { width, height } = Dimensions.get("window");
  const aspectRatio = height / width;
  const backgroundResizeMode: "cover" | "contain" =
    aspectRatio > 2 ? "contain" : "cover";

  useEffect(() => {
    // Check if user is already authenticated
    const checkAuth = async () => {
      const authenticated = await isAuthenticated();
      if (authenticated) {
        router.replace("/(tabs)/home");
      }
    };

    checkAuth();
  }, [router]);

  return (
    <View style={{ flex: 1, paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <ImageBackground
        source={require("../assets/images/onboarding.png")}
        style={{ flex: 1, width: "100%", height: "100%" }}
        resizeMode={backgroundResizeMode}
        imageStyle={{
          width: "100%",
          height: "100%",
          resizeMode: "cover",
          alignSelf: "center",
        }}
      >
        {/* blurred full-cover image behind */}
        <Image
          source={require("../assets/images/onboarding.png")}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            resizeMode: "cover",
            alignSelf: "center",
          }}
          blurRadius={18}
        />

        {/* Show full image centered (not cropped) on top of blurred cover */}
        <Image
          source={require("../assets/images/onboarding.png")}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            resizeMode: "contain",
            alignSelf: "center",
          }}
        />

        {/* LIGHT OVERLAY FOR READABILITY */}
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.18)",
          }}
        />

        {/* TOP LOGO WITH GLASS EFFECT */}
        <View className="w-full items-center mt-8">
          <View
            className="rounded-3xl p-3 items-center"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.2)",
              borderWidth: 1,
              borderColor: "rgba(255, 255, 255, 0.3)",
              // Note: shadow* props are deprecated, consider using alternative styling
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.2,
              shadowRadius: 10,
              elevation: 5,
            }}
          >
            <Image
              source={require("../assets/images/logo.png")}
              style={{
                width: isTabletDevice ? widthPercentage(40) : widthPercentage(60),
                height: isTabletDevice ? heightPercentage(10) : heightPercentage(8),
                maxWidth: 250,
                maxHeight: 100,
              }}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* CENTER CONTENT WITH GLASS EFFECT */}
        <View className="flex-1 justify-center items-center px-6">
          <View
            className="rounded-3xl p-6 items-center"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.15)",
              borderWidth: 1,
              borderColor: "rgba(255, 255, 255, 0.25)",
              width: isTabletDevice ? widthPercentage(70) : widthPercentage(90),
              maxWidth: 500,
            }}
          >
            <Text className="text-white text-3xl font-bold text-center mb-4">
              Transform Your Wellness
            </Text>

            <Text className="text-white/90 text-center text-base leading-6 mb-2">
              Physical, mental & spiritual health combined into one beautiful journey.
            </Text>
          </View>
        </View>

        {/* GET STARTED BUTTON WITH GLASS EFFECT */}
        <View className="px-6 pb-14">
          <TouchableOpacity
            onPress={() => router.push("/screens/signin")}
            style={{
              backgroundColor: "rgba(255,255,255,0.28)",
              borderWidth: 1,
              borderColor: "rgba(255,255,255,0.45)",
              borderRadius: 14,
              paddingVertical: 14,
            }}
          >
            <Text className="text-white text-center text-lg font-semibold">
              Get Started
            </Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
}