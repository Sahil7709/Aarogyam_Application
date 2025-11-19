import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Animated, Dimensions, Image, ImageBackground, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { heightPercentage, isTablet, widthPercentage } from './utils/responsive';

export default function Splash() {
  const router = useRouter();
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.8);
  const isTabletDevice = isTablet();
  const { width, height } = Dimensions.get('window');
  const aspectRatio = height / width;
  // For very tall devices, use 'contain' to avoid cropping important parts of the image
  const backgroundResizeMode: 'cover' | 'contain' = aspectRatio > 2 ? 'contain' : 'cover';

  useEffect(() => {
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
      router.replace('/onboarding');
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView className="flex-1">
      <StatusBar style="light" />

      {/* Full-screen background image */}
      <ImageBackground
        source={require('../assets/images/splash.png')}
        style={{ flex: 1, width: '100%', height: '100%' }}
        resizeMode={backgroundResizeMode}
        imageStyle={{ width: '100%', height: '100%', resizeMode: backgroundResizeMode, alignSelf: 'center' }}
      >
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
            {/* Logo Box with Glass Effect */}
            <View 
              className="rounded-3xl p-4 mb-6 items-center"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                borderWidth: 1,
                borderColor: 'rgba(255, 255, 255, 0.3)',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.2,
                shadowRadius: 10,
                elevation: 5,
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
            </View>

            {/* Title with Glass Effect */}
            <View 
              className="rounded-2xl px-6 py-3 mb-8"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                borderWidth: 1,
                borderColor: 'rgba(255, 255, 255, 0.3)',
              }}
            >
              <Text className="text-white text-xl font-bold tracking-wide text-center">
                By Samishti & Co.
              </Text>
            </View>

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