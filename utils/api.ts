// src/services/api.ts
// API service for Aarogyam mobile app (Expo / React Native friendly)



const getBaseUrl = () => {
  const fromEnv = process.env.EXPO_PUBLIC_API_BASE_URL;
  if (fromEnv && fromEnv.length) return fromEnv;

  // Fallback to localhost for development
  return 'http://192.168.1.188:5001'; // Use the same IP as in .env file, port 5001 for testing
};

export const API_BASE_URL = getBaseUrl();

/* ================= AUTH TOKEN ================= */

let authToken: string | null = null;

export const setAuthToken = (token: string | null) => {
  authToken = token;
};

export const getAuthToken = () => authToken;

/* ================= CACHE ================= */

const apiCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export const clearCache = (endpoint?: string) => {
  if (!endpoint) {
    apiCache.clear();
    return;
  }

  [...apiCache.keys()].forEach(key => {
    if (key.includes(endpoint)) apiCache.delete(key);
  });
};

export const clearAllCache = () => {
  apiCache.clear();
};

/* ================= HELPERS ================= */

const buildUrl = (endpoint: string) => {
  if (!endpoint) throw new Error('Endpoint required');

  if (endpoint.startsWith('http')) return endpoint;

  const ep = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;

  if (ep.startsWith('/api/')) {
    return `${API_BASE_URL}${ep}`;
  }

  return `${API_BASE_URL}/api${ep}`;
};

const parseJsonSafely = async (res: Response) => {
  const text = await res.text();
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    return text || null;
  }
};

/* ================= CORE REQUEST ================= */

const apiRequest = async (
  endpoint: string,
  options: {
    method?: string;
    body?: any;
    headers?: Record<string, string>;
    cache?: boolean; // 👈 NEW FLAG
  } = {}
) => {
  const url = buildUrl(endpoint);
  const method = (options.method || 'GET').toUpperCase();
  const useCache = options.cache !== false && method === 'GET';

  const cacheKey = `${method}:${url}`;

  // ✅ READ CACHE (ONLY FOR GET)
  if (useCache && apiCache.has(cacheKey)) {
    const cached = apiCache.get(cacheKey)!;
    if (Date.now() - cached.timestamp < CACHE_DURATION) {
      return { data: cached.data, error: null, status: 200 };
    }
    apiCache.delete(cacheKey);
  }

  const headers: Record<string, string> = {
    ...(options.headers || {}),
  };

  const token = getAuthToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let body: any;
  if (options.body !== undefined) {
    if (options.body instanceof FormData) {
      body = options.body;
    } else {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(options.body);
    }
  }

  try {
    const res = await fetch(url, {
      method,
      headers,
      body,
    });

    const parsed = await parseJsonSafely(res);

    // ✅ SUCCESS
    if (res.ok) {
      if (useCache) {
        apiCache.set(cacheKey, {
          data: parsed,
          timestamp: Date.now(),
        });
      }

      return {
        data: parsed,
        error: null,
        status: res.status,
      };
    }

    // ❌ ERROR (DO NOT CACHE)
    return {
      data: null,
      error: parsed?.error || parsed?.message || `HTTP ${res.status}`,
      status: res.status,
      raw: parsed,
    };
  } catch (err: any) {
    return {
      data: null,
      error: `Network error: ${err?.message || 'Unknown error'}`,
      status: null,
    };
  }
};

/* ================= HEALTH ================= */

export const testConnectivity = async () =>
  apiRequest('/health', { method: 'GET', cache: false });

/* ================= REPORT API ================= */

export const reportAPI = {
  getReports: async () =>
    apiRequest('/reports', { method: 'GET' }),

  getReportById: async (id: string) =>
    apiRequest(`/reports/${id}`, { method: 'GET' }),

  getReportStats: async () =>
    apiRequest('/reports/stats', { method: 'GET' }),

  getReportAbnormalities: async (id: string) =>
    apiRequest(`/reports/${id}/abnormalities`, { method: 'GET' }),

  // 🔥 IMPORTANT: NO CACHE HERE
  getReportTrendAnalysis: async () =>
    apiRequest('/reports/trend-analysis', {
      method: 'GET',
      cache: false, // 👈 FIX
    }),

  createReport: async (data: any) => {
    clearCache('/reports');
    return apiRequest('/reports', { method: 'POST', body: data });
  },

  updateReport: async (id: string, data: any) => {
    clearCache('/reports');
    return apiRequest(`/reports/${id}`, { method: 'PUT', body: data });
  },

  deleteReport: async (id: string) => {
    clearCache('/reports');
    return apiRequest(`/reports/${id}`, { method: 'DELETE' });
  },
};

/* ================= APPOINTMENT API ================= */

export const appointmentAPI = {
  createAppointment: async (data: any) => {
    clearCache('/appointments');
    return apiRequest('/appointments', { method: 'POST', body: data });
  },

  createPublicAppointment: async (data: any) => {
    clearCache('/appointments');
    return apiRequest('/appointments/public', { method: 'POST', body: data });
  },

  getAppointments: async () =>
    apiRequest('/appointments', { method: 'GET' }),

  getAppointmentById: async (id: string) =>
    apiRequest(`/appointments/${id}`, { method: 'GET' }),

  updateAppointmentStatus: async (id: string, status: string) => {
    clearCache('/appointments');
    return apiRequest(`/appointments/${id}`, { method: 'PUT', body: { status } });
  },

  updateAppointment: async (id: string, data: any) => {
    clearCache('/appointments');
    return apiRequest(`/appointments/${id}`, { method: 'PUT', body: data });
  },

  cancelAppointment: async (id: string) => {
    clearCache('/appointments');
    return apiRequest(`/appointments/${id}`, { method: 'DELETE' });
  },
};

/* ================= EXPORT ================= */

export default {
  API_BASE_URL,
  setAuthToken,
  clearCache,
  clearAllCache,
  testConnectivity,
  reportAPI,
  appointmentAPI,
};
