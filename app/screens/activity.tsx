import React, { useState, useEffect } from 'react';
import { Text, View, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import Toast from 'react-native-toast-message';
import HealthService from '../../utils/healthService';

export default function ActivityScreen() {
  const [steps, setSteps] = useState<number | null>(null);
  const [distance, setDistance] = useState<number | null>(null);
  const [calories, setCalories] = useState<number | null>(null);
  const [heartRate, setHeartRate] = useState<any[] | null>(null);
  const [weight, setWeight] = useState<number | null>(null);
  const [height, setHeight] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [permissionsGranted, setPermissionsGranted] = useState(false);

  useEffect(() => {
    checkPermissionsAndLoadData();
  }, []);

  const checkPermissionsAndLoadData = async () => {
    setLoading(true);
    try {
      // Initialize Health Connect
      const initialized = await HealthService.initializeHealthConnect();
      if (!initialized) {
        Toast.show({
          type: 'error',
          text1: 'Health Connect Error',
          text2: 'Failed to initialize Health Connect. Please make sure Health Connect is installed on your device.',
        });
        setLoading(false);
        return;
      }

      // Check if we have permissions
      const granted = await HealthService.requestPermissions();
      setPermissionsGranted(granted);

      if (granted) {
        await loadHealthData();
      } else {
        Toast.show({
          type: 'error',
          text1: 'Permission Denied',
          text2: 'Please grant permission to access health data in order to view your activity information.',
        });
      }
    } catch (error) {
      console.error('Error initializing health service:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to initialize health service. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const loadHealthData = async () => {
    try {
      setLoading(true);
      
      // Load all health data in parallel
      const [
        stepsData,
        distanceData,
        caloriesData,
        heartRateData,
        weightData,
        heightData
      ] = await Promise.all([
        HealthService.getTodaysSteps(),
        HealthService.getTodaysDistance(),
        HealthService.getTodaysCalories(),
        HealthService.getRecentHeartRate(),
        HealthService.getLatestWeight(),
        HealthService.getLatestHeight()
      ]);

      setSteps(stepsData);
      setDistance(distanceData);
      setCalories(caloriesData);
      setHeartRate(heartRateData);
      setWeight(weightData);
      setHeight(heightData);
    } catch (error) {
      console.error('Error loading health data:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to load health data. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const formatDistance = (meters: number | null) => {
    if (meters === null) return 'N/A';
    // Convert meters to kilometers
    return `${(meters / 1000).toFixed(2)} km`;
  };

  const formatWeight = (kilograms: number | null) => {
    if (kilograms === null) return 'N/A';
    // Convert kilograms to pounds for display
    return `${kilograms.toFixed(1)} kg (${(kilograms * 2.20462).toFixed(1)} lbs)`;
  };

  const formatHeight = (meters: number | null) => {
    if (meters === null) return 'N/A';
    // Convert meters to centimeters and feet/inches
    const cm = meters * 100;
    const feet = Math.floor(cm / 30.48);
    const inches = Math.round((cm % 30.48) / 2.54);
    return `${cm.toFixed(1)} cm (${feet}'${inches}")`;
  };

  const getLatestHeartRate = () => {
    if (!heartRate || heartRate.length === 0) return 'N/A';
    // Get the most recent heart rate measurement
    const latest = heartRate[heartRate.length - 1];
    const date = new Date(latest.startTime).toLocaleTimeString();
    return `${latest.beatsPerMinute} BPM (${date})`;
  };

  const requestPermissions = async () => {
    try {
      const granted = await HealthService.requestPermissions();
      setPermissionsGranted(granted);
      
      if (granted) {
        Toast.show({
          type: 'success',
          text1: 'Permission Granted',
          text2: 'You can now view your health data.',
        });
        await loadHealthData();
      } else {
        Toast.show({
          type: 'error',
          text1: 'Permission Denied',
          text2: 'Please grant permission in your device settings to access health data.',
        });
      }
    } catch (error) {
      console.error('Error requesting permissions:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to request permissions. Please try again.',
      });
    }
  };

  return (
    <ScrollView className="flex-1 bg-gray-50 p-4">
      <View className="mb-6">
        <Text className="text-2xl font-bold text-gray-800 mb-2">Today's Activity</Text>
        <Text className="text-gray-600">Track your daily health and fitness progress</Text>
      </View>

      {loading ? (
        <View className="flex-1 justify-center items-center py-10">
          <ActivityIndicator size="large" color="#0d493d" />
          <Text className="mt-4 text-gray-600">Loading your health data...</Text>
        </View>
      ) : !permissionsGranted ? (
        <View className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <Text className="text-lg font-semibold text-gray-800 mb-2">Access Required</Text>
          <Text className="text-gray-600 mb-4">
            To view your health and fitness data, we need permission to access Health Connect.
          </Text>
          <TouchableOpacity
            className="bg-[#0d493d] py-3 px-4 rounded-lg"
            onPress={requestPermissions}
          >
            <Text className="text-white text-center font-medium">Grant Permission</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {/* Steps Card */}
          <View className="bg-white rounded-xl p-6 shadow-sm mb-4">
            <View className="flex-row items-center mb-2">
              <Text className="text-lg font-semibold text-gray-800 flex-1">Steps</Text>
              <Text className="text-2xl font-bold text-[#0d493d]">{steps !== null ? steps.toLocaleString() : 'N/A'}</Text>
            </View>
            <Text className="text-gray-500 text-sm">Today's step count</Text>
          </View>

          {/* Distance Card */}
          <View className="bg-white rounded-xl p-6 shadow-sm mb-4">
            <View className="flex-row items-center mb-2">
              <Text className="text-lg font-semibold text-gray-800 flex-1">Distance</Text>
              <Text className="text-2xl font-bold text-[#0d493d]">{formatDistance(distance)}</Text>
            </View>
            <Text className="text-gray-500 text-sm">Distance traveled today</Text>
          </View>

          {/* Calories Card */}
          <View className="bg-white rounded-xl p-6 shadow-sm mb-4">
            <View className="flex-row items-center mb-2">
              <Text className="text-lg font-semibold text-gray-800 flex-1">Calories</Text>
              <Text className="text-2xl font-bold text-[#0d493d]">{calories !== null ? Math.round(calories).toLocaleString() : 'N/A'}</Text>
            </View>
            <Text className="text-gray-500 text-sm">Calories burned today</Text>
          </View>

          {/* Heart Rate Card */}
          <View className="bg-white rounded-xl p-6 shadow-sm mb-4">
            <View className="flex-row items-center mb-2">
              <Text className="text-lg font-semibold text-gray-800 flex-1">Heart Rate</Text>
              <Text className="text-2xl font-bold text-[#0d493d]">{getLatestHeartRate()}</Text>
            </View>
            <Text className="text-gray-500 text-sm">Most recent heart rate measurement</Text>
          </View>

          {/* Body Metrics Section */}
          <View className="mb-4">
            <Text className="text-xl font-bold text-gray-800 mb-4">Body Metrics</Text>
            
            {/* Weight Card */}
            <View className="bg-white rounded-xl p-6 shadow-sm mb-4">
              <View className="flex-row items-center mb-2">
                <Text className="text-lg font-semibold text-gray-800 flex-1">Weight</Text>
                <Text className="text-2xl font-bold text-[#0d493d]">{formatWeight(weight)}</Text>
              </View>
              <Text className="text-gray-500 text-sm">Latest weight measurement</Text>
            </View>

            {/* Height Card */}
            <View className="bg-white rounded-xl p-6 shadow-sm mb-4">
              <View className="flex-row items-center mb-2">
                <Text className="text-lg font-semibold text-gray-800 flex-1">Height</Text>
                <Text className="text-2xl font-bold text-[#0d493d]">{formatHeight(height)}</Text>
              </View>
              <Text className="text-gray-500 text-sm">Height measurement</Text>
            </View>
          </View>

          {/* Refresh Button */}
          <TouchableOpacity
            className="bg-[#0d493d] py-3 px-4 rounded-lg mb-6"
            onPress={loadHealthData}
            disabled={loading}
          >
            <Text className="text-white text-center font-medium">
              {loading ? 'Refreshing...' : 'Refresh Data'}
            </Text>
          </TouchableOpacity>
        </>
      )}

      <Toast />
    </ScrollView>
  );
}