// Simple test script to verify Health Connect functionality
const { 
  initialize, 
  requestPermission, 
  readRecords,
  getGrantedPermissions,
  openHealthConnectSettings
} = require('react-native-health-connect');

async function testHealthConnect() {
  try {
    console.log('Testing Health Connect integration...');
    
    // Test initialization
    console.log('\n1. Initializing Health Connect...');
    const isInitialized = await initialize();
    console.log('Health Connect initialized:', isInitialized);
    
    if (!isInitialized) {
      console.log('❌ Failed to initialize Health Connect');
      return;
    }
    
    // Test getting granted permissions
    console.log('\n2. Getting granted permissions...');
    const grantedPermissions = await getGrantedPermissions();
    console.log('Granted permissions:', grantedPermissions);
    
    // Test requesting permissions
    console.log('\n3. Requesting permissions...');
    const permissionsToRequest = [
      { accessType: 'read', recordType: 'Steps' },
      { accessType: 'read', recordType: 'HeartRate' }
    ];
    
    const requestedPermissions = await requestPermission(permissionsToRequest);
    console.log('Requested permissions result:', requestedPermissions);
    
    // Test reading steps data (if permission was granted)
    if (requestedPermissions.some(p => p.recordType === 'Steps' && p.accessType === 'read')) {
      console.log('\n4. Reading steps data...');
      try {
        const stepsResult = await readRecords('Steps', {
          timeRangeFilter: {
            operator: 'between',
            startTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // Last 7 days
            endTime: new Date().toISOString()
          }
        });
        console.log('Steps data:', stepsResult);
      } catch (error) {
        console.log('Error reading steps data:', error.message);
      }
    }
    
    // Test reading heart rate data (if permission was granted)
    if (requestedPermissions.some(p => p.recordType === 'HeartRate' && p.accessType === 'read')) {
      console.log('\n5. Reading heart rate data...');
      try {
        const heartRateResult = await readRecords('HeartRate', {
          timeRangeFilter: {
            operator: 'between',
            startTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // Last 7 days
            endTime: new Date().toISOString()
          }
        });
        console.log('Heart rate data:', heartRateResult);
      } catch (error) {
        console.log('Error reading heart rate data:', error.message);
      }
    }
    
    console.log('\n✅ Health Connect test completed!');
    
  } catch (error) {
    console.error('❌ Health Connect test failed with error:', error);
  }
}

testHealthConnect();