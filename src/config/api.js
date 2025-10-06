const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

export const api = {
  baseURL: API_BASE_URL,
  
  // Residents API
  residents: {
    getAll: async (params = {}) => {
      const queryString = new URLSearchParams(params).toString();
      const url = `${API_BASE_URL}/residents${queryString ? '?' + queryString : ''}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch residents');
      return response.json();
    },
    
    getById: async (id) => {
      const response = await fetch(`${API_BASE_URL}/residents/${id}`);
      if (!response.ok) throw new Error('Failed to fetch resident');
      return response.json();
    },
    
    create: async (data) => {
      const response = await fetch(`${API_BASE_URL}/residents`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Failed to create resident');
      return response.json();
    },
    
    update: async (id, data) => {
      const response = await fetch(`${API_BASE_URL}/residents/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Failed to update resident');
      return response.json();
    },
    
    delete: async (id) => {
      const response = await fetch(`${API_BASE_URL}/residents/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete resident');
      return response.json();
    }
  },
  
  // Payments API (to be implemented on backend)
  payments: {
    getAll: async () => {
      // Will connect to backend once payment endpoints are created
      console.log('Payments API not yet connected');
      return [];
    },
    create: async (data) => {
      console.log('Create payment:', data);
      return { success: true };
    }
  },
  
  // Expenses API (to be implemented on backend)
  expenses: {
    getAll: async () => {
      console.log('Expenses API not yet connected');
      return [];
    },
    create: async (data) => {
      console.log('Create expense:', data);
      return { success: true };
    }
  }
};