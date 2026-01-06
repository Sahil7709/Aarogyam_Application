import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL, setAuthToken } from './api';

// Store the phone number for OTP verification
let storedPhoneNumber: string | null = null;

// Send OTP to phone number via backend (which will use Twilio)
export async function sendOtpToPhone(phoneNumber: string) {
  try {
    console.log("Sending OTP request to backend for:", phoneNumber);
    
    const response = await fetch(`${API_BASE_URL}/api/auth/send-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ phone: phoneNumber }),
    });

    // Check if response is ok
    if (!response.ok) {
      // If it's a network error or server unreachable
      if (response.status === 0) {
        console.log("Network error: Unable to connect to server");
        return { success: false, error: 'Unable to connect to server. Please check your internet connection and try again.' };
      }
      
      // For other HTTP errors
      const errorData: any = await response.json().catch(() => ({}));
      console.log("Server error sending OTP:", response.status, errorData);
      return { success: false, error: errorData.message || `Server error (${response.status})` };
    }

    const data: any = await response.json();
    
    console.log("OTP sent successfully:", data);
    // Store the phone number for later verification
    storedPhoneNumber = phoneNumber;
    return { success: true, sessionId: data.sessionId };
  } catch (error) {
    console.log("Network error sending OTP:", error);
    return { success: false, error: 'Network error. Please check your internet connection and try again.' };
  }
}

// Verify OTP
export async function confirmOtp(otp: string, phone?: string) {
  try {
    console.log("Verifying OTP:", otp);
    
    // Use passed phone number or fallback to stored one
    const phoneNumberToUse = phone || storedPhoneNumber;
    
    if (!phoneNumberToUse) {
      return { success: false, error: 'No phone number found. Please request OTP first.' };
    }
    
    const response = await fetch(`${API_BASE_URL}/api/auth/verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        phone: phoneNumberToUse,
        otp 
      }),
    });

    // Check if response is ok
    if (!response.ok) {
      // If it's a network error or server unreachable
      if (response.status === 0) {
        console.log("Network error: Unable to connect to server");
        return { success: false, error: 'Unable to connect to server. Please check your internet connection and try again.' };
      }
      
      // For other HTTP errors
      const errorData: any = await response.json().catch(() => ({}));
      console.log("Server error verifying OTP:", response.status, errorData);
      return { success: false, error: errorData.message || `Server error (${response.status})` };
    }

    const data: any = await response.json();
    
    console.log("OTP verified successfully:", data);
    // Store the token
    if (data.token) {
      await AsyncStorage.setItem('userToken', data.token);
      // Also set the token in the API utility
      setAuthToken(data.token);
    }
    return { success: true, ...data };
  } catch (error) {
    console.log("Network error verifying OTP:", error);
    return { success: false, error: 'Network error. Please check your internet connection and try again.' };
  }
}

// Check if phone number is registered before sending OTP
export async function checkPhoneNumberRegistration(phoneNumber: string) {
  try {
    console.log("Checking if phone number is registered:", phoneNumber);
    
    const response = await fetch(`${API_BASE_URL}/api/auth/check-phone`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ phoneNumber }), // This is correct
    });

    // Check if response is ok
    if (!response.ok) {
      // If it's a network error or server unreachable
      if (response.status === 0) {
        console.log("Network error: Unable to connect to server");
        return { registered: false, authorized: false, isRegistered: false, error: 'Unable to connect to server. Please check your internet connection and try again.' };
      }
      
      // For other HTTP errors
      const errorData: any = await response.json().catch(() => ({}));
      console.log("Server error checking phone number:", response.status, errorData);
      return { registered: false, authorized: false, isRegistered: false, error: errorData.message || `Server error (${response.status})` };
    }

    const data: any = await response.json();
    
    return { 
      registered: data.registered, 
      authorized: data.authorized,
      isRegistered: data.isRegistered,
      message: data.message 
    };
  } catch (error) {
    console.log("Network error checking phone number:", error);
    // Check if it's a TypeError which usually indicates network issues
    if (error instanceof TypeError && error.message === 'Network request failed') {
      return { registered: false, authorized: false, isRegistered: false, error: 'Network error. Please check your internet connection and ensure the server is running.' };
    }
    return { registered: false, authorized: false, isRegistered: false, error: 'Network error. Please check your internet connection and try again.' };
  }
}

// Email/password registration
export async function signUpWithEmail(
  name: string, 
  email: string, 
  password: string, 
  phone?: string,
  bloodGroup?: string,
  height?: string,
  weight?: string,
  allergies?: string,
  location?: string
) {
  try {
    console.log("Registering user with email:", email);
    
    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        name, 
        email, 
        password, 
        phone,
        bloodGroup,
        height,
        weight,
        allergies,
        location
      }),
    });

    const data: any = await response.json();
    
    if (response.ok) {
      console.log("Registration successful:", data);
      // Store the token
      if (data.token) {
        await AsyncStorage.setItem('userToken', data.token);
        // Also set the token in the API utility
        setAuthToken(data.token);
      }
      return { success: true, ...data };
    } else {
      console.log("Registration failed:", data.message);
      return { success: false, error: data.message };
    }
  } catch (error) {
    console.log("Network error during registration:", error);
    return { success: false, error: 'Network error' };
  }
}

// Email/password login
export async function signInWithEmail(email: string, password: string) {
  try {
    console.log("Logging in user with email:", email);
    
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data: any = await response.json();
    
    if (response.ok) {
      console.log("Login successful:", data);
      // Store the token
      if (data.token) {
        await AsyncStorage.setItem('userToken', data.token);
        // Also set the token in the API utility
        setAuthToken(data.token);
      }
      return { success: true, ...data };
    } else {
      console.log("Login failed:", data.message);
      return { success: false, error: data.message };
    }
  } catch (error) {
    console.log("Network error during login:", error);
    return { success: false, error: 'Network error' };
  }
}

// Sign out
export async function signOut() {
  try {
    await AsyncStorage.removeItem('userToken');
    // Also clear the token from API utility
    setAuthToken(null);
    // Clear all API cache on logout
    const apiModule = await import('./api');
    apiModule.clearAllCache();
    console.log("User signed out successfully");
    return { success: true };
  } catch (error) {
    console.log("Error during sign out:", error);
    return { success: false, error: 'Error during sign out' };
  }
}

// Check if user is authenticated
export async function isAuthenticated() {
  try {
    const token = await AsyncStorage.getItem('userToken');
    // Also check if token is still valid by trying to set it
    if (token) {
      setAuthToken(token);
      return true;
    }
    return false;
  } catch (error) {
    console.log("Error checking authentication:", error);
    return false;
  }
}

// Initialize auth token in API utility
export async function initAuthToken() {
  try {
    const token = await AsyncStorage.getItem('userToken');
    if (token) {
      setAuthToken(token);
    }
    return !!token;
  } catch (error) {
    console.log("Error initializing auth token:", error);
    return false;
  }
}

// Get stored token
export async function getAuthToken() {
  try {
    return await AsyncStorage.getItem('userToken');
  } catch (error) {
    console.log("Error getting auth token:", error);
    return null;
  }
}

// Get user profile
export async function getUserProfile() {
  try {
    const token = await AsyncStorage.getItem('userToken');
    if (!token) {
      return { success: false, error: 'Not authenticated' };
    }
    
    const response = await fetch(`${API_BASE_URL}/api/auth/profile`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data: any = await response.json();
    
    if (response.ok) {
      console.log("Profile fetched successfully:", data);
      // Support both response shapes: { user: { role } } and { role }
      const role = (data.role) || (data.user && data.user.role) || null;
      return { success: true, user: { ...data.user, role } };
    } else {
      console.log("Failed to fetch profile:", data.message);
      return { success: false, error: data.message };
    }
  } catch (error) {
    console.log("Network error fetching profile:", error);
    return { success: false, error: 'Network error' };
  }
}

// Check if user profile is complete
export async function isUserProfileComplete() {
  try {
    const token = await AsyncStorage.getItem('userToken');
    if (!token) {
      return { success: false, error: 'Not authenticated' };
    }
    
    const response = await fetch(`${API_BASE_URL}/api/auth/profile`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data: any = await response.json();
    
    if (response.ok) {
      // Check if user has completed essential profile information
      const user = data.user || data;
      const hasEssentialInfo = user.name && user.email && user.phone;
      
      return { 
        success: true, 
        isComplete: hasEssentialInfo,
        isRegistered: user.isRegistered,
        user: { ...user } 
      };
    } else {
      console.log("Failed to fetch profile:", data.message);
      return { success: false, error: data.message };
    }
  } catch (error) {
    console.log("Network error checking profile completeness:", error);
    return { success: false, error: 'Network error' };
  }
}

// Complete profile for admin-authorized users
export async function completeProfileForAuthorizedUser(
  name: string, 
  email: string, 
  password: string, 
  phone: string,
  bloodGroup?: string,
  height?: string,
  weight?: string,
  allergies?: string,
  location?: string
) {
  try {
    console.log("Completing profile for authorized user with phone:", phone);
    
    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        name, 
        email, 
        password, 
        phone,
        bloodGroup,
        height,
        weight,
        allergies,
        location
      }),
    });

    const data: any = await response.json();
    
    if (response.ok) {
      console.log("Profile completion successful:", data);
      // Store the token
      if (data.token) {
        await AsyncStorage.setItem('userToken', data.token);
        // Also set the token in the API utility
        setAuthToken(data.token);
      }
      return { success: true, ...data };
    } else {
      console.log("Profile completion failed:", data.message);
      return { success: false, error: data.message };
    }
  } catch (error) {
    console.log("Network error during profile completion:", error);
    return { success: false, error: 'Network error' };
  }
}

// Update user profile
export async function updateUserProfile(profileData: any) {
  try {
    const token = await AsyncStorage.getItem('userToken');
    if (!token) {
      return { success: false, error: 'Not authenticated' };
    }
    
    const response = await fetch(`${API_BASE_URL}/api/auth/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(profileData),
    });

    const data: any = await response.json();
    
    if (response.ok) {
      console.log("Profile updated successfully:", data);
      // Support both response shapes: { user: { role } } and { role }
      const role = (data.role) || (data.user && data.user.role) || null;
      return { success: true, user: { ...data.user, role } };
    } else {
      console.log("Failed to update profile:", data.message);
      return { success: false, error: data.message };
    }
  } catch (error) {
    console.log("Network error updating profile:", error);
    return { success: false, error: 'Network error' };
  }
}
