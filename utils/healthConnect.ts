import {
  initialize,
  requestPermission,
  readRecords,
  getGrantedPermissions,
  revokeAllPermissions,
  openHealthConnectSettings,
} from 'react-native-health-connect';

import type {
  Permission,
} from 'react-native-health-connect';

// Check if Health Connect is available (graceful degradation for Expo Go)
const isHealthConnectAvailable = (): boolean => {
  // In Expo Go, native modules like react-native-health-connect are not available
  // We can check if the module is properly linked by trying to access a function
  try {
    // This will throw an error in Expo Go but work in a development build
    return typeof initialize === 'function';
  } catch (error) {
    return false;
  }
};

// Initialize Health Connect
export const initializeHealthConnect = async (): Promise<boolean> => {
  // First check if Health Connect is available
  if (!isHealthConnectAvailable()) {
    console.warn('Health Connect is not available (likely running in Expo Go)');
    return false;
  }
  
  try {
    const result = await initialize();
    return result;
  } catch (error) {
    console.error('Failed to initialize Health Connect:', error);
    // Check if the error is specifically about the module not being linked
    if (error instanceof Error && error.message.includes("doesn't seem to be linked")) {
      console.warn('Health Connect module not linked - this is expected in Expo Go');
    }
    return false;
  }
};

// Request permissions for specific records
export const requestHealthConnectPermissions = async (
  permissions: Permission[]
): Promise<Permission[]> => {
  // Check if Health Connect is available
  if (!isHealthConnectAvailable()) {
    console.warn('Health Connect is not available (likely running in Expo Go)');
    return [];
  }
  
  try {
    const result = await requestPermission(permissions);
    return result as Permission[];
  } catch (error) {
    console.error('Failed to request Health Connect permissions:', error);
    return [];
  }
};

// Read health records
export const readHealthConnectRecords = async (request: any): Promise<any> => {
  // Check if Health Connect is available
  if (!isHealthConnectAvailable()) {
    throw new Error('Health Connect is not available (likely running in Expo Go)');
  }
  
  try {
    // @ts-ignore - Type issue with react-native-health-connect types
    const result = await readRecords(request);
    return result;
  } catch (error) {
    console.error('Failed to read Health Connect records:', error);
    throw error;
  }
};

// Get granted permissions
export const getHealthConnectPermissions = async (): Promise<Permission[]> => {
  // Check if Health Connect is available
  if (!isHealthConnectAvailable()) {
    return [];
  }
  
  try {
    const result = await getGrantedPermissions();
    return result as Permission[];
  } catch (error) {
    console.error('Failed to get Health Connect permissions:', error);
    return [];
  }
};

// Revoke all permissions
export const revokeHealthConnectPermissions = async (): Promise<void> => {
  // Check if Health Connect is available
  if (!isHealthConnectAvailable()) {
    return;
  }
  
  try {
    await revokeAllPermissions();
  } catch (error) {
    console.error('Failed to revoke Health Connect permissions:', error);
  }
};

// Open Health Connect settings
export const openHealthConnectSettingsPage = async (): Promise<void> => {
  // Check if Health Connect is available
  if (!isHealthConnectAvailable()) {
    throw new Error('Health Connect is not available (likely running in Expo Go)');
  }
  
  try {
    await openHealthConnectSettings();
  } catch (error) {
    console.error('Failed to open Health Connect settings:', error);
  }
};