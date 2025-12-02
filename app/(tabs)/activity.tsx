import React from 'react';
import { Redirect } from 'expo-router';

export default function ActivityTab() {
  // Redirect to the activity screen in the screens directory
  return <Redirect href="/screens/activity" />;
}