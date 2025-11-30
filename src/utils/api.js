import axios from 'axios';

const API_BASE_URL = '/api';

// Named exports for all API functions
export const apiLogin = async (credentials) => {
  return axios.post(`${API_BASE_URL}/login`, credentials);
};

export const apiLogout = async () => {
  return axios.post(`${API_BASE_URL}/logout`);
};

export const apiFetchLeads = async () => {
  return axios.get(`${API_BASE_URL}/leads`);
};

export const apiCreateLead = async (leadData) => {
  return axios.post(`${API_BASE_URL}/leads`, leadData);
};

export const apiUpdateLead = async (leadId, leadData) => {
  return axios.put(`${API_BASE_URL}/leads/${leadId}`, leadData);
};

export const apiDeleteLead = async (leadId) => {
  return axios.delete(`${API_BASE_URL}/leads/${leadId}`);
};

// Ensure all required API functions are exported as named exports
export const apiFetch = async (endpoint) => {
  return axios.get(`${API_BASE_URL}/${endpoint}`);
};

// Add stubs for missing functions
export const apiGetAnalytics = async () => {
  throw new Error('Function not implemented: apiGetAnalytics');
};

// Add other required API functions as needed

// Add fetchLeads function if it doesn't exist
export async function fetchLeads() {
  const response = await axios.get('/api/leads');
  return response.data;
}

// Ensure all functions are exported as named exports
export function getData() {
  // ...existing code...
}

export function postData() {
  // ...existing code...
}