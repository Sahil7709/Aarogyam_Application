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

export default function Activity() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [steps, setSteps] = useState<any[]>([]);
  const [heartRate, setHeartRate] = useState<any[]>([]);

  useEffect(() => {
    initHealthConnect();
  }, []);

  const initHealthConnect = async () => {
    try {
      const result = await initializeHealthConnect();
      setIsInitialized(result);
      
      if (result) {
        const grantedPermissions = await getHealthConnectPermissions();
        setPermissions(grantedPermissions);
      }
    } catch (error) {
      console.error('Error initializing Health Connect:', error);
      Alert.alert('Error', 'Failed to initialize Health Connect');
    }
  };

  const requestPermissions = async () => {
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
      Alert.alert('Error', 'Failed to read steps data');
    }
  };

  const readHeartRate = async () => {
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
      Alert.alert('Error', 'Failed to read heart rate data');
    }
  };

  const openSettings = async () => {
    try {
      await openHealthConnectSettingsPage();
    } catch (error) {
      console.error('Error opening settings:', error);
      Alert.alert('Error', 'Failed to open Health Connect settings');
    }
  };

  return (
    <ScrollView className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold text-center mb-6 text-blue-600">Health Connect</Text>
      
      <View className="mb-6 p-4 bg-blue-50 rounded-lg">
        <Text className="text-lg font-semibold mb-2">Status</Text>
        <Text>Initialized: {isInitialized ? 'Yes' : 'No'}</Text>
        <Text>Permissions Granted: {permissions.length}</Text>
      </View>
      
      <View className="mb-6">
        <TouchableOpacity 
          className="bg-blue-500 py-3 px-4 rounded-lg mb-3"
          onPress={requestPermissions}
          disabled={!isInitialized}
        >
          <Text className="text-white text-center font-semibold">Request Permissions</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          className="bg-green-500 py-3 px-4 rounded-lg mb-3"
          onPress={readSteps}
          disabled={!isInitialized || permissions.length === 0}
        >
          <Text className="text-white text-center font-semibold">Read Steps Data</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          className="bg-purple-500 py-3 px-4 rounded-lg mb-3"
          onPress={readHeartRate}
          disabled={!isInitialized || permissions.length === 0}
        >
          <Text className="text-white text-center font-semibold">Read Heart Rate Data</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          className="bg-gray-500 py-3 px-4 rounded-lg"
          onPress={openSettings}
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