import { projectId, publicAnonKey } from '../../utils/supabase/info';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-af684750`;

async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${publicAnonKey}`,
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.details || 'API request failed');
  }

  return data;
}

export const api = {
  applications: {
    create: (data: any) => apiRequest('/applications', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    getAll: () => apiRequest('/applications'),
    getById: (id: string) => apiRequest(`/applications/${id}`),
    delete: (id: string) => apiRequest(`/applications/${id}`, {
      method: 'DELETE',
    }),
  },
  messages: {
    create: (data: any) => apiRequest('/messages', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    getAll: () => apiRequest('/messages'),
    getById: (id: string) => apiRequest(`/messages/${id}`),
    delete: (id: string) => apiRequest(`/messages/${id}`, {
      method: 'DELETE',
    }),
  },
  stats: {
    get: () => apiRequest('/stats'),
  },
};
