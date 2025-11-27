# Aarogyam Healthcare Wellness Clinic App

Healthcare Wellness Clinic App built with React Native and Expo.

## Features
- User Authentication (Email/Password & Google Sign-In)
- Tab-based Navigation (Home, Doctors, Team, Profile, More)
- Appointment Booking
- Medical Records Access
- User Profile Management

## Get Started

1. Install dependencies
   ```bash
   npm install
   ```

2. Start the app
   ```bash
   npx expo start
   ```

## Authentication Setup

### Firebase Configuration
The app uses Firebase for authentication. The configuration is located in `firebaseConfig.js`.

### Google Sign-In Setup
To enable Google Sign-In, you need to:

1. Go to your Firebase Console
2. Navigate to Authentication > Sign-in method
3. Enable Google sign-in provider
4. Copy your Web Client ID, iOS Client ID, and Android Client ID
5. Replace the placeholder IDs in `app/screens/signin.tsx`:
   ```typescript
   const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
     clientId: "YOUR_WEB_CLIENT_ID_HERE.apps.googleusercontent.com",
     iosClientId: "YOUR_IOS_CLIENT_ID_HERE.apps.googleusercontent.com",
     androidClientId: "YOUR_ANDROID_CLIENT_ID_HERE.apps.googleusercontent.com",
   });
   ```

## Available Scripts
- `npm start`: Start the development server
- `npm run android`: Run on Android
- `npm run ios`: Run on iOS
- `npm run web`: Run on Web
- `npm run lint`: Run ESLint

## Technologies Used
- React Native with Expo
- Firebase Authentication
- NativeWind (Tailwind CSS for React Native)
- React Navigation
- Redux Toolkit"# Aarogyam_Application" 
"# Aarogyam_Application" 
"# Aarogyam_Application" 
