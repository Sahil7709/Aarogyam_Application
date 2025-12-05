// src/services/api.ts
// API service for Aarogyam mobile app (Expo / React Native friendly)

const getBaseUrl = () => {
  // Read from environment or fallback
  const fromEnv = process.env.EXPO_PUBLIC_API_BASE_URL;
  if (fromEnv && fromEnv.length) return fromEnv;
  // dev fallback for emulator (but prefer explicit EXPO_PUBLIC_API_BASE_URL)
  // return 'http://10.0.2.2:5000';
  return 'https://aarogyam-backend-l9yg.onrender.com';

};

export const API_BASE_URL = getBaseUrl();

// In-memory token storage (works for RN; optionally persist to SecureStore later)
let authToken: string | null = null;
export const setAuthToken = (token: string | null) => {
  authToken = token;
};
const getAuthToken = () => authToken;

// Cache for GET requests
const apiCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

/**
 * Normalizes endpoint -> absolute url
 * - If endpoint is absolute (starts with http) -> returns as-is
 * - If endpoint starts with /api/... -> join BASE + endpoint
 * - If endpoint starts with /... (no /api) -> join BASE + /api + endpoint
 */
const buildUrl = (endpoint: string) => {
  if (!endpoint) throw new Error('Endpoint required');
  if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) return endpoint;

  // ensure leading slash
  const ep = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;

  if (ep.startsWith('/api/')) {
    return `${API_BASE_URL}${ep}`;
  }

  // default behavior: add /api prefix if not present
  return `${API_BASE_URL}/api${ep}`;
};

const parseJsonSafely = async (res: Response) => {
  const txt = await res.text();
  try {
    return txt ? JSON.parse(txt) : null;
  } catch {
    // not JSON
    return txt || null;
  }
};

const apiRequest = async (endpoint: string, options: any = {}) => {
  const url = buildUrl(endpoint);
  const method = (options.method || 'GET').toUpperCase();

  // Create cache key for GET requests
  const cacheKey = `${method}:${url}`;

  // Check cache for GET requests
  if (method === 'GET' && apiCache.has(cacheKey)) {
    const { data, timestamp } = apiCache.get(cacheKey)!;
    if (Date.now() - timestamp < CACHE_DURATION) {
      return { data, error: null, status: 200 };
    } else {
      // Remove expired cache entry
      apiCache.delete(cacheKey);
    }
  }

  // method default GET
  // clone headers safely
  const headers: Record<string, string> = {
    ...(options.headers || {}),
  };

  // apply Content-Type for non-GET when not provided and body is not FormData
  const bodyProvided = options.body !== undefined && options.body !== null;
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;

  if (method !== 'GET' && bodyProvided && !isFormData && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  // auth
  const token = getAuthToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  // stringify body when needed (not for FormData)
  let body: any = undefined;
  if (bodyProvided) {
    if (isFormData) {
      body = options.body; // leave formdata as-is; remove Content-Type header if present (browser sets boundary)
      // remove Content-Type header if developer accidentally set it
      if (headers['Content-Type']) delete headers['Content-Type'];
    } else if (typeof options.body === 'string') {
      body = options.body;
    } else {
      try {
        body = JSON.stringify(options.body);
      } catch (err) {
        body = options.body;
      }
    }
  }

  const fetchConfig: RequestInit = {
    method,
    headers,
    ...(body !== undefined ? { body } : {}),
    // credentials omitted for RN/fetch; set if you require cookies in web
  };

  try {
    const res = await fetch(url, fetchConfig);

    // Try parse JSON/text
    const parsed = await parseJsonSafely(res);

    if (res.ok) {
      // Cache GET responses
      if (method === 'GET') {
        apiCache.set(cacheKey, { data: parsed, timestamp: Date.now() });
      }
      return { data: parsed, error: null, status: res.status };
    }

    // non-ok
    const message = (parsed && (parsed.message || parsed.error)) || `HTTP ${res.status}: ${res.statusText}`;
    
    // Clear cache on error
    apiCache.delete(cacheKey);
    
    return { data: null, error: message, status: res.status, raw: parsed };
  } catch (err: any) {
    // Clear cache on network error
    apiCache.delete(cacheKey);
    
    return { data: null, error: `Network error - ${err?.message || 'check device/network/backend'}`, status: null };
  }
};

// Helper function to clear cache for a specific endpoint
export const clearCache = (endpoint: string) => {
  const keysToDelete: string[] = [];
  apiCache.forEach((value, key) => {
    if (key.endsWith(endpoint)) {
      keysToDelete.push(key);
    }
  });
  keysToDelete.forEach(key => apiCache.delete(key));
};

// Helper function to clear all cache
export const clearAllCache = () => {
  apiCache.clear();
};

// convenience health check
export const testConnectivity = async () => {
  return apiRequest('/health', { method: 'GET' }); // buildUrl will add /api -> /api/health
};

/* ----------------- Specific API groups ----------------- */

// Auth
export const authAPI = {
  register: async (userData: any) => apiRequest('/auth/register', { method: 'POST', body: userData }),
  login: async (credentials: any) => {
    // Clear cache on login
    clearAllCache();
    return apiRequest('/auth/login', { method: 'POST', body: credentials });
  },
  getProfile: async () => apiRequest('/auth/profile', { method: 'GET' }),
  updateProfile: async (profileData: any) => apiRequest('/auth/profile', { method: 'PUT', body: profileData }),
  // add more auth helpers as needed
};

// Appointments
export const appointmentAPI = {
  createAppointment: async (appointmentData: any) => {
    // Clear cache when creating appointment
    clearCache('/appointments');
    return apiRequest('/appointments', { method: 'POST', body: appointmentData });
  },
  createPublicAppointment: async (appointmentData: any) => apiRequest('/appointments/public', { method: 'POST', body: appointmentData }),
  getAppointments: async () => {
    return apiRequest('/appointments', { method: 'GET' });
  },
  getAppointmentById: async (id: string) => apiRequest(`/appointments/${id}`, { method: 'GET' }),
  updateAppointment: async (id: string, appointmentData: any) => {
    // Clear cache when updating appointment
    clearCache('/appointments');
    return apiRequest(`/appointments/${id}`, { method: 'PUT', body: appointmentData });
  },
  cancelAppointment: async (id: string) => {
    // Clear cache when deleting appointment
    clearCache('/appointments');
    return apiRequest(`/appointments/${id}`, { method: 'DELETE' });
  },
};

// Reports
export const reportAPI = {
  createReport: async (reportData: any) => {
    // Clear cache when creating report
    clearCache('/reports');
    return apiRequest('/reports', { method: 'POST', body: reportData });
  },
  getReports: async () => apiRequest('/reports', { method: 'GET' }),
  getReportById: async (id: string) => apiRequest(`/reports/${id}`, { method: 'GET' }),
  updateReport: async (id: string, reportData: any) => {
    // Clear cache when updating report
    clearCache('/reports');
    return apiRequest(`/reports/${id}`, { method: 'PUT', body: reportData });
  },
  deleteReport: async (id: string) => {
    // Clear cache when deleting report
    clearCache('/reports');
    return apiRequest(`/reports/${id}`, { method: 'DELETE' });
  },
  getReportStats: async () => apiRequest('/reports/stats', { method: 'GET' }),
  getReportAbnormalities: async (id: string) => apiRequest(`/reports/${id}/abnormalities`, { method: 'GET' }),
};

// Contact
export const contactAPI = {
  submitMessage: async (messageData: any) => apiRequest('/contact', { method: 'POST', body: messageData }),
  getMessages: async () => apiRequest('/contact', { method: 'GET' }),
  updateMessageStatus: async (id: string, status: string) => {
    // Clear cache when updating message
    clearCache('/contact');
    return apiRequest(`/contact/${id}`, { method: 'PUT', body: { status } });
  },
  deleteMessage: async (id: string) => {
    // Clear cache when deleting message
    clearCache('/contact');
    return apiRequest(`/contact/${id}`, { method: 'DELETE' });
  },
};

// Chat
export const chatAPI = {
  createConversation: async (title?: string) => {
    return apiRequest('/chat', { method: 'POST', body: { title } });
  },
  getConversations: async () => {
    return apiRequest('/chat', { method: 'GET' });
  },
  getConversationById: async (id: string) => {
    return apiRequest(`/chat/${id}`, { method: 'GET' });
  },
  sendMessage: async (conversationId: string, content: string) => {
    return apiRequest(`/chat/${conversationId}/messages`, {
      method: 'POST',
      body: {
        sender: 'user',
        content
      }
    });
  },
  addAIResponse: async (conversationId: string, content: string) => {
    return apiRequest(`/chat/${conversationId}/messages`, {
      method: 'POST',
      body: {
        sender: 'ai',
        content
      }
    });
  },
  deleteConversation: async (id: string) => {
    return apiRequest(`/chat/${id}`, { method: 'DELETE' });
  }
};

export default {
  API_BASE_URL,
  setAuthToken,
  testConnectivity,
  clearCache,
  clearAllCache,
  authAPI,
  appointmentAPI,
  reportAPI,
  contactAPI,
  chatAPI
};