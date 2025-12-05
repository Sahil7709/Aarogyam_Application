import React, { useEffect, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import {
  initializeHealthConnect,
  requestHealthConnectPermissions,
  readHealthConnectRecords,
  getHealthConnectPermissions,
  openHealthConnectSettingsPage,
} from '../../utils/healthConnect';
import type { Permission } from 'react-native-health-connect';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Activity() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [steps, setSteps] = useState<any[]>([]);
  const [heartRate, setHeartRate] = useState<any[]>([]);
  const [initializationError, setInitializationError] = useState<string | null>(null);

  useEffect(() => {
    initHealthConnect();
  }, []);

  const initHealthConnect = async () => {
    try {
      const result = await initializeHealthConnect();
      setIsInitialized(result);
      setInitializationError(null);
      
      if (result) {
        const grantedPermissions = await getHealthConnectPermissions();
        setPermissions(grantedPermissions);
      }
    } catch (error) {
      console.error('Error initializing Health Connect:', error);
      setInitializationError(error instanceof Error ? error.message : 'Unknown error');
      // Don't show alert for initialization errors to avoid disrupting the user experience
    }
  };

  const requestPermissions = async () => {
    if (!isInitialized) {
      Alert.alert('Not Available', 'Health Connect is not available on this device or in Expo Go.');
      return;
    }
    
    try {
      const permissionsToRequest: Permission[] = [
        { accessType: 'read', recordType: 'Steps' },
        { accessType: 'read', recordType: 'HeartRate' },
      ];
      
      const grantedPermissions = await requestHealthConnectPermissions(permissionsToRequest);
      setPermissions(grantedPermissions);
      
      if (grantedPermissions.length > 0) {
        Alert.alert('Success', 'Permissions granted successfully');
      } else {
        Alert.alert('Info', 'No permissions were granted');
      }
    } catch (error) {
      console.error('Error requesting permissions:', error);
      Alert.alert('Error', 'Failed to request permissions');
    }
  };

  const readSteps = async () => {
    if (!isInitialized) {
      Alert.alert('Not Available', 'Health Connect is not available on this device or in Expo Go.');
      return;
    }
    
    try {
      const result = await readHealthConnectRecords({
        recordType: 'Steps',
        timeRangeFilter: {
          operator: 'between',
          startTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // Last 7 days
          endTime: new Date().toISOString(),
        },
      });
      
      setSteps(result.records);
      Alert.alert('Success', `Loaded ${result.records.length} steps records`);
    } catch (error) {
      console.error('Error reading steps:', error);
      if (error instanceof Error && error.message.includes('not available')) {
        Alert.alert('Not Available', 'Health Connect is not available on this device or in Expo Go.');
      } else {
        Alert.alert('Error', 'Failed to read steps data');
      }
    }
  };

  const readHeartRate = async () => {
    if (!isInitialized) {
      Alert.alert('Not Available', 'Health Connect is not available on this device or in Expo Go.');
      return;
    }
    
    try {
      const result = await readHealthConnectRecords({
        recordType: 'HeartRate',
        timeRangeFilter: {
          operator: 'between',
          startTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // Last 7 days
          endTime: new Date().toISOString(),
        },
      });
      
      setHeartRate(result.records);
      Alert.alert('Success', `Loaded ${result.records.length} heart rate records`);
    } catch (error) {
      console.error('Error reading heart rate:', error);
      if (error instanceof Error && error.message.includes('not available')) {
        Alert.alert('Not Available', 'Health Connect is not available on this device or in Expo Go.');
      } else {
        Alert.alert('Error', 'Failed to read heart rate data');
      }
    }
  };

  const openSettings = async () => {
    if (!isInitialized) {
      Alert.alert('Not Available', 'Health Connect is not available on this device or in Expo Go.');
      return;
    }
    
    try {
      await openHealthConnectSettingsPage();
    } catch (error) {
      console.error('Error opening settings:', error);
      if (error instanceof Error && error.message.includes('not available')) {
        Alert.alert('Not Available', 'Health Connect is not available on this device or in Expo Go.');
      } else {
        Alert.alert('Error', 'Failed to open Health Connect settings');
      }
    }
  };

  return (
    <ScrollView className="flex-1 bg-white p-4">
      <SafeAreaView />
      <Text className="text-2xl font-bold text-center mb-6 text-blue-600">Health Connect</Text>
      
      {initializationError ? (
        <View className="mb-6 p-4 bg-red-50 rounded-lg">
          <Text className="text-lg font-semibold mb-2 text-red-700">Health Connect Unavailable</Text>
          <Text className="text-red-600">
            {initializationError.includes("doesn't seem to be linked") 
              ? "Health Connect is not available in Expo Go. Please use a development build or physical device with Health Connect installed."
              : initializationError}
          </Text>
        </View>
      ) : !isInitialized ? (
        <View className="mb-6 p-4 bg-yellow-50 rounded-lg">
          <Text className="text-lg font-semibold mb-2 text-yellow-700">Health Connect Not Available</Text>
          <Text className="text-yellow-600">
            Health Connect is not available in Expo Go. Please use a development build or physical device with Health Connect installed.
          </Text>
        </View>
      ) : (
        <View className="mb-6 p-4 bg-blue-50 rounded-lg">
          <Text className="text-lg font-semibold mb-2">Status</Text>
          <Text>Initialized: {isInitialized ? 'Yes' : 'No'}</Text>
          <Text>Permissions Granted: {permissions.length}</Text>
        </View>
      )}
      
      <View className="mb-6">
        <TouchableOpacity 
          className={`py-3 px-4 rounded-lg mb-3 ${isInitialized ? 'bg-blue-500' : 'bg-gray-400'}`}
          onPress={requestPermissions}
          disabled={!isInitialized}
        >
          <Text className="text-white text-center font-semibold">Request Permissions</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          className={`py-3 px-4 rounded-lg mb-3 ${isInitialized ? 'bg-green-500' : 'bg-gray-400'}`}
          onPress={readSteps}
          disabled={!isInitialized}
        >
          <Text className="text-white text-center font-semibold">Read Steps Data</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          className={`py-3 px-4 rounded-lg mb-3 ${isInitialized ? 'bg-purple-500' : 'bg-gray-400'}`}
          onPress={readHeartRate}
          disabled={!isInitialized}
        >
          <Text className="text-white text-center font-semibold">Read Heart Rate Data</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          className={`py-3 px-4 rounded-lg ${isInitialized ? 'bg-gray-500' : 'bg-gray-400'}`}
          onPress={openSettings}
          disabled={!isInitialized}
        >
          <Text className="text-white text-center font-semibold">Open Health Connect Settings</Text>
        </TouchableOpacity>
      </View>
      
      {steps.length > 0 && (
        <View className="mb-6 p-4 bg-green-50 rounded-lg">
          <Text className="text-lg font-semibold mb-2">Steps Data ({steps.length} records)</Text>
          {steps.slice(0, 5).map((step, index) => (
            <View key={index} className="mb-2 p-2 bg-white rounded">
              <Text>Steps: {step.count}</Text>
              <Text>Start: {new Date(step.startTime).toLocaleString()}</Text>
              <Text>End: {new Date(step.endTime).toLocaleString()}</Text>
            </View>
          ))}
          {steps.length > 5 && <Text>... and {steps.length - 5} more records</Text>}
        </View>
      )}
      
      {heartRate.length > 0 && (
        <View className="mb-6 p-4 bg-purple-50 rounded-lg">
          <Text className="text-lg font-semibold mb-2">Heart Rate Data ({heartRate.length} records)</Text>
          {heartRate.slice(0, 5).map((hr, index) => (
            <View key={index} className="mb-2 p-2 bg-white rounded">
              <Text>BPM: {hr.beatsPerMinute}</Text>
              <Text>Time: {new Date(hr.time).toLocaleString()}</Text>
            </View>
          ))}
          {heartRate.length > 5 && <Text>... and {heartRate.length - 5} more records</Text>}
        </View>
      )}
    </ScrollView>
  );
}