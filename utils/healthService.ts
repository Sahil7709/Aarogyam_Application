import { Platform } from 'react-native';
import {
  initialize,
  requestPermission,
  readRecords,
  aggregate,
  getGrantedPermissions,
  DataType,
} from 'react-native-health-connect';

class HealthService {
  private isInitialized = false;

  /**
   * Initialize the Health Connect API
   */
  async initializeHealthConnect(): Promise<boolean> {
    if (Platform.OS !== 'android') {
      console.log('Health Connect is only available on Android');
      return false;
    }

    try {
      const result = await initialize();
      this.isInitialized = result;
      return result;
    } catch (error) {
      console.error('Failed to initialize Health Connect:', error);
      return false;
    }
  }

  /**
   * Request permission to access health data
   */
  async requestPermissions(): Promise<boolean> {
    if (!this.isInitialized) {
      const initialized = await this.initializeHealthConnect();
      if (!initialized) {
        return false;
      }
    }

    try {
      // Request permissions for steps, distance, and calories
      const granted = await requestPermission([
        { accessType: 'read', recordType: 'Steps' },
        { accessType: 'read', recordType: 'Distance' },
        { accessType: 'read', recordType: 'TotalCaloriesBurned' },
        { accessType: 'read', recordType: 'HeartRate' },
        { accessType: 'read', recordType: 'Weight' },
        { accessType: 'read', recordType: 'Height' },
      ]);

      return granted;
    } catch (error) {
      console.error('Failed to request permissions:', error);
      return false;
    }
  }

  /**
   * Get today's step count
   */
  async getTodaysSteps(): Promise<number | null> {
    if (!this.isInitialized) {
      const initialized = await this.initializeHealthConnect();
      if (!initialized) {
        return null;
      }
    }

    try {
      const now = new Date();
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      
      const steps = await readRecords('Steps', {
        timeRangeFilter: {
          operator: 'between',
          startTime: startOfDay.toISOString(),
          endTime: now.toISOString(),
        },
      });

      // Sum all steps recorded today
      const totalSteps = steps.reduce((sum, record) => sum + record.count, 0);
      return totalSteps;
    } catch (error) {
      console.error('Failed to get today\'s steps:', error);
      return null;
    }
  }

  /**
   * Get today's distance
   */
  async getTodaysDistance(): Promise<number | null> {
    if (!this.isInitialized) {
      const initialized = await this.initializeHealthConnect();
      if (!initialized) {
        return null;
      }
    }

    try {
      const now = new Date();
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      
      const distances = await readRecords('Distance', {
        timeRangeFilter: {
          operator: 'between',
          startTime: startOfDay.toISOString(),
          endTime: now.toISOString(),
        },
      });

      // Sum all distances recorded today (in meters)
      const totalDistance = distances.reduce((sum, record) => sum + record.distance.inMeters, 0);
      return totalDistance;
    } catch (error) {
      console.error('Failed to get today\'s distance:', error);
      return null;
    }
  }

  /**
   * Get today's calories burned
   */
  async getTodaysCalories(): Promise<number | null> {
    if (!this.isInitialized) {
      const initialized = await this.initializeHealthConnect();
      if (!initialized) {
        return null;
      }
    }

    try {
      const now = new Date();
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      
      const calories = await readRecords('TotalCaloriesBurned', {
        timeRangeFilter: {
          operator: 'between',
          startTime: startOfDay.toISOString(),
          endTime: now.toISOString(),
        },
      });

      // Sum all calories recorded today (in kilocalories)
      const totalCalories = calories.reduce((sum, record) => sum + record.energy.inKilocalories, 0);
      return totalCalories;
    } catch (error) {
      console.error('Failed to get today\'s calories:', error);
      return null;
    }
  }

  /**
   * Get recent heart rate measurements
   */
  async getRecentHeartRate(): Promise<any[] | null> {
    if (!this.isInitialized) {
      const initialized = await this.initializeHealthConnect();
      if (!initialized) {
        return null;
      }
    }

    try {
      const now = new Date();
      const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      
      const heartRates = await readRecords('HeartRate', {
        timeRangeFilter: {
          operator: 'between',
          startTime: oneWeekAgo.toISOString(),
          endTime: now.toISOString(),
        },
      });

      return heartRates;
    } catch (error) {
      console.error('Failed to get heart rate data:', error);
      return null;
    }
  }

  /**
   * Get latest weight measurement
   */
  async getLatestWeight(): Promise<number | null> {
    if (!this.isInitialized) {
      const initialized = await this.initializeHealthConnect();
      if (!initialized) {
        return null;
      }
    }

    try {
      const weights = await readRecords('Weight', {
        limit: 1,
        ascending: false, // Get the most recent record
      });

      if (weights.length > 0) {
        return weights[0].weight.inKilograms;
      }
      
      return null;
    } catch (error) {
      console.error('Failed to get weight data:', error);
      return null;
    }
  }

  /**
   * Get latest height measurement
   */
  async getLatestHeight(): Promise<number | null> {
    if (!this.isInitialized) {
      const initialized = await this.initializeHealthConnect();
      if (!initialized) {
        return null;
      }
    }

    try {
      const heights = await readRecords('Height', {
        limit: 1,
        ascending: false, // Get the most recent record
      });

      if (heights.length > 0) {
        return heights[0].height.inMeters;
      }
      
      return null;
    } catch (error) {
      console.error('Failed to get height data:', error);
      return null;
    }
  }

  /**
   * Get aggregated step count for a period
   */
  async getAggregatedSteps(startDate: Date, endDate: Date): Promise<number | null> {
    if (!this.isInitialized) {
      const initialized = await this.initializeHealthConnect();
      if (!initialized) {
        return null;
      }
    }

    try {
      const result = await aggregate({
        recordType: 'Steps',
        aggregationType: 'count',
        timeRangeFilter: {
          operator: 'between',
          startTime: startDate.toISOString(),
          endTime: endDate.toISOString(),
        },
      });

      return result?.count ?? null;
    } catch (error) {
      console.error('Failed to get aggregated steps:', error);
      return null;
    }
  }
}

export default new HealthService();