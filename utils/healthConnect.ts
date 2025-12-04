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

// Initialize Health Connect
export const initializeHealthConnect = async (): Promise<boolean> => {
  try {
    const result = await initialize();
    return result;
  } catch (error) {
    console.error('Failed to initialize Health Connect:', error);
    return false;
  }
};

// Request permissions for specific records
export const requestHealthConnectPermissions = async (
  permissions: Permission[]
): Promise<Permission[]> => {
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
  try {
    await revokeAllPermissions();
  } catch (error) {
    console.error('Failed to revoke Health Connect permissions:', error);
  }
};

// Open Health Connect settings
export const openHealthConnectSettingsPage = async (): Promise<void> => {
  try {
    await openHealthConnectSettings();
  } catch (error) {
    console.error('Failed to open Health Connect settings:', error);
  }
};