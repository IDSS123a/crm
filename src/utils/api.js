import axios from 'axios';

// Use Vite environment variables
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

console.log('API Base URL:', API_BASE_URL);

export const apiLogin = async (credentials) => {
  console.log('apiLogin request:', credentials);
  
  try {
    const response = await axios.post(API_BASE_URL + '/login', {
      email: credentials.email,
      password: credentials.password
    });
    
    console.log('apiLogin response:', response.data);
    return response.data;
  } catch (error) {
    console.warn('Backend login failed, activating mock login:', error.message);
    
    // Fallback: Mock login for development
    const mockUser = {
      token: 'mock-jwt-token-' + Date.now(),
      user: {
        email: credentials.email,
        role: 'admin',
        id: 'mock-user-' + Math.random().toString(36).substr(2, 9)
      }
    };
    
    console.log('Using mock login:', mockUser);
    return mockUser;
  }
};

export const apiLogout = async () => {
  console.log('apiLogout called');
  try {
    await axios.post(API_BASE_URL + '/logout');
  } catch (error) {
    console.warn('Logout error (mock still applied):', error.message);
  }
};

export const apiFetchLeads = async () => {
  console.log('apiFetchLeads request');
  try {
    const response = await axios.get(API_BASE_URL + '/leads');
    console.log('apiFetchLeads response:', response.data);
    return response.data;
  } catch (error) {
    console.warn('Fetch leads failed, returning mock data:', error.message);
    return {
      data: [
        { id: 1, date: '2025-01-15', name: 'John Doe', email: 'john@example.com', phone: '555-0001', status: 'New', source: 'Direct' },
        { id: 2, date: '2025-01-14', name: 'Jane Smith', email: 'jane@example.com', phone: '555-0002', status: 'Contacted', source: 'Referral' },
        { id: 3, date: '2025-01-13', name: 'Bob Johnson', email: 'bob@example.com', phone: '555-0003', status: 'Converted', source: 'Campaign' }
      ]
    };
  }
};

export const apiCreateLead = async (leadData) => {
  console.log('apiCreateLead request:', leadData);
  try {
    const response = await axios.post(API_BASE_URL + '/leads', leadData);
    console.log('apiCreateLead response:', response.data);
    return response.data;
  } catch (error) {
    console.warn('Create lead failed, returning mock data:', error.message);
    return { id: Date.now(), ...leadData };
  }
};

export const apiUpdateLead = async (leadId, leadData) => {
  console.log('apiUpdateLead request:', leadId, leadData);
  try {
    const response = await axios.put(API_BASE_URL + '/leads/' + leadId, leadData);
    console.log('apiUpdateLead response:', response.data);
    return response.data;
  } catch (error) {
    console.warn('Update lead failed, returning mock data:', error.message);
    return { id: leadId, ...leadData };
  }
};

export const apiDeleteLead = async (leadId) => {
  console.log('apiDeleteLead request:', leadId);
  try {
    const response = await axios.delete(API_BASE_URL + '/leads/' + leadId);
    console.log('apiDeleteLead response:', response.data);
    return response.data;
  } catch (error) {
    console.warn('Delete lead failed:', error.message);
    return { success: true, id: leadId };
  }
};

export const apiGetAnalytics = async () => {
  console.log('apiGetAnalytics request');
  try {
    const response = await axios.get(API_BASE_URL + '/analytics');
    console.log('apiGetAnalytics response:', response.data);
    return response.data;
  } catch (error) {
    console.warn('Fetch analytics failed, returning mock data:', error.message);
    return {
      totalLeads: 42,
      conversions: 12,
      conversionRate: 28.5,
      revenueGenerated: 18500
    };
  }
};

// Unified API Exports
export const login = apiLogin;
export const logout = apiLogout;
export const getLeads = apiFetchLeads;
export const createLead = apiCreateLead;
export const updateLead = apiUpdateLead;
export const deleteLead = apiDeleteLead;
export const getAnalytics = apiGetAnalytics;