import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Image, ImageBackground, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { isAuthenticated } from '../utils/twilioAuth';

// Small layout helpers used by the splash screen.
function isTablet() {
  const { width, height } = Dimensions.get('window');
  return Math.min(width, height) >= 600;
}

function widthPercentage(percent: number) {
  const { width } = Dimensions.get('window');
  return (width * percent) / 100;
}

function heightPercentage(percent: number) {
  const { height } = Dimensions.get('window');
  return (height * percent) / 100;
}


export default function Splash() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const isTabletDevice = isTablet();
  const { width, height } = Dimensions.get('window');
  const aspectRatio = height / width;
  const backgroundResizeMode: 'cover' | 'contain' = aspectRatio > 2 ? 'contain' : 'cover';

  useEffect(() => {
    // Check authentication status
    const checkAuthAndRedirect = async () => {
      const authenticated = await isAuthenticated();
      
      // Animate the splash screen
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 5,
          tension: 50,
          useNativeDriver: true,
        })
      ]).start();

      const timer = setTimeout(() => {
        if (authenticated) {
          router.replace('/(tabs)/home');
        } else {
          router.replace('/onboarding');
        }
      }, 3000);

      return () => clearTimeout(timer);
    };

    checkAuthAndRedirect();
  }, [fadeAnim, scaleAnim, router]);

  return (
    <SafeAreaView className="flex-1">
      <StatusBar style="light" />

      {/* Full-screen background image */}
      <ImageBackground
        source={require('../assets/images/splash.png')}
        style={{ flex: 1, width: '100%', height: '100%' }}
        resizeMode={backgroundResizeMode}
        imageStyle={{ width: '100%', height: '100%', resizeMode: 'cover', alignSelf: 'center' }}
      >
        {/* blurred full-cover image behind */}
        <Image
          source={require('../assets/images/splash.png')}
          style={{ position: 'absolute', width: '100%', height: '100%', resizeMode: 'cover', alignSelf: 'center' }}
          blurRadius={18}
        />

        {/* Show full image centered (not cropped) on top of blurred cover */}
        <Image
          source={require('../assets/images/splash.png')}
          style={{ position: 'absolute', width: '100%', height: '100%', resizeMode: 'contain', alignSelf: 'center' }}
        />

        {/* dark overlay to ensure readability */}
        <Animated.View
          className="flex-1 justify-center items-center px-4"
          style={{
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
            backgroundColor: 'rgba(0,0,0,0.35)'
          }}
        >
          {/* Glassmorphism Container */}
          <View
            className="rounded-3xl items-center p-6"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              borderWidth: 1,
              borderColor: 'rgba(255, 255, 255, 0.2)',
              width: isTabletDevice ? widthPercentage(60) : widthPercentage(85),
              maxWidth: 400,
            }}
          >
            <Image
              source={require('../assets/images/logo.png')}
              style={{
                width: isTabletDevice ? widthPercentage(50) : widthPercentage(70),
                height: isTabletDevice ? heightPercentage(15) : heightPercentage(12),
                maxWidth: 300,
                maxHeight: 120,
              }}
              resizeMode="contain"
            />

            {/* Loading Indicator */}
            <View className="flex-row items-center">
              <View className="h-2 w-2 bg-white rounded-full mx-1 animate-pulse" />
              <View className="h-2 w-2 bg-white rounded-full mx-1 animate-pulse delay-100" />
              <View className="h-2 w-2 bg-white rounded-full mx-1 animate-pulse delay-200" />
              <Text className="text-white/80 text-sm ml-3">Loading Please Wait...</Text>
            </View>
          </View>
        </Animated.View>
      </ImageBackground>
    </SafeAreaView>
  );
}