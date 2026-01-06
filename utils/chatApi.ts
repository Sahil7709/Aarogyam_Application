// utils/chatApi.ts
// API service for Aarogyam chat functionality

import { API_BASE_URL, setAuthToken, clearCache, getAuthToken } from './api';

// Internal function to make API requests
const apiRequest = async (
  endpoint: string,
  options: {
    method?: string;
    body?: any;
    headers?: Record<string, string>;
    cache?: boolean;
  } = {}
) => {
  const url = `${API_BASE_URL}${endpoint.startsWith('/api') ? endpoint : `/api${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`}`;
  const method = (options.method || 'GET').toUpperCase();

  const headers: Record<string, string> = {
    ...(options.headers || {}),
  };

  const token = getAuthToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let body: any;
  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(options.body);
  }

  try {
    const res = await fetch(url, {
      method,
      headers,
      body,
    });

    const parsed = await res.json();

    if (res.ok) {
      return {
        data: parsed,
        error: null,
        status: res.status,
      };
    }

    return {
      data: null,
      error: (parsed && typeof parsed === 'object' && (parsed as any).error) || (parsed && typeof parsed === 'object' && (parsed as any).message) || `HTTP ${res.status}`,
      status: res.status,
    };
  } catch (err: any) {
    return {
      data: null,
      error: `Network error: ${err?.message || 'Unknown error'}`,
      status: null,
    };
  }
};

// Chat API functions
export const chatAPI = {
  // Create a new conversation
  createConversation: async (title?: string) => {
    clearCache('/chat');
    return apiRequest('/chat', {
      method: 'POST',
      body: { title: title || 'Medical Consultation' }
    });
  },

  // Get all conversations for the user
  getConversations: async () => {
    return apiRequest('/chat', { method: 'GET' });
  },

  // Get a specific conversation by ID
  getConversationById: async (id: string) => {
    return apiRequest(`/chat/${id}`, { method: 'GET' });
  },

  // Send a message in a conversation
  sendMessage: async (conversationId: string, content: string) => {
    return apiRequest(`/chat/${conversationId}/messages`, {
      method: 'POST',
      body: { 
        sender: 'user',
        content 
      }
    });
  },

  // Add an AI response to a conversation
  addAIResponse: async (conversationId: string, content: string) => {
    return apiRequest(`/chat/${conversationId}/messages`, {
      method: 'POST',
      body: { 
        sender: 'ai',
        content 
      }
    });
  },

  // Delete a conversation
  deleteConversation: async (id: string) => {
    clearCache('/chat');
    return apiRequest(`/chat/${id}`, { method: 'DELETE' });
  }
};

export default chatAPI;