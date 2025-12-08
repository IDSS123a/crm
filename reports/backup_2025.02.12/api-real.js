const isDevelopment = window.location.hostname === 'localhost' || 
                      window.location.hostname === '127.0.0.1';

const API_BASE = isDevelopment 
  ? 'http://localhost:3001' 
  : 'https://script.google.com/macros/s/AKfycbyRRjnzgbwIktQF6KBKO4sITNZkzUcFkstP_xF2RTWyiCdlWuK53sP681rmuBz1_uUc/exec';

console.log('🔧 Environment:', isDevelopment ? 'DEVELOPMENT' : 'PRODUCTION');
console.log('🔧 API Base URL:', API_BASE);

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  
  console.log('📤 API Request:', {
    url,
    method: options.method || 'GET',
    body: options.body
  });

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...getAuthHeaders(),
        ...options.headers
      }
    });

    const data = await response.json();
    
    console.log('📥 API Response:', {
      status: response.status,
      ok: response.ok,
      data
    });

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('❌ API Error:', error);
    throw error;
  }
}

// LOGIN
export async function apiLogin(credentials) {
  return apiRequest('/', {
    method: 'POST',
    body: JSON.stringify({
      action: 'login',
      ...credentials
    })
  });
}

// DASHBOARD
export async function apiGetDashboard() {
  return apiRequest('/', {
    method: 'POST',
    body: JSON.stringify({
      action: 'getDashboard'
    })
  });
}

// ACTIVITIES
export async function apiGetActivities() {
  return apiRequest('/', {
    method: 'POST',
    body: JSON.stringify({
      action: 'getActivities'
    })
  });
}

// LEADS
export async function apiGetLeads() {
  return apiRequest('/', {
    method: 'POST',
    body: JSON.stringify({
      action: 'getLeads'
    })
  });
}

export async function apiCreateLead(leadData) {
  return apiRequest('/', {
    method: 'POST',
    body: JSON.stringify({
      action: 'addLead',
      ...leadData
    })
  });
}

export async function apiUpdateLead(leadId, leadData) {
  return apiRequest('/', {
    method: 'POST',
    body: JSON.stringify({
      action: 'updateLead',
      id: leadId,
      ...leadData
    })
  });
}

export async function apiDeleteLead(leadId) {
  return apiRequest('/', {
    method: 'POST',
    body: JSON.stringify({
      action: 'deleteLead',
      id: leadId
    })
  });
}

// CAMPAIGNS
export async function apiGetCampaigns() {
  return apiRequest('/', {
    method: 'POST',
    body: JSON.stringify({
      action: 'getCampaigns'
    })
  });
}

export async function apiCreateCampaign(campaignData) {
  return apiRequest('/', {
    method: 'POST',
    body: JSON.stringify({
      action: 'addCampaign',
      ...campaignData
    })
  });
}

export async function apiUpdateCampaign(campaignId, campaignData) {
  return apiRequest('/', {
    method: 'POST',
    body: JSON.stringify({
      action: 'updateCampaign',
      id: campaignId,
      ...campaignData
    })
  });
}

export async function apiDeleteCampaign(campaignId) {
  return apiRequest('/', {
    method: 'POST',
    body: JSON.stringify({
      action: 'deleteCampaign',
      id: campaignId
    })
  });
}

// ANALYTICS
export async function apiGetAnalytics(timeRange) {
  return apiRequest('/', {
    method: 'POST',
    body: JSON.stringify({
      action: 'getAnalytics',
      timeRange
    })
  });
}

// Export all functions
export default {
  apiLogin,
  apiGetDashboard,
  apiGetActivities,
  apiGetLeads,
  apiCreateLead,
  apiUpdateLead,
  apiDeleteLead,
  apiGetCampaigns,
  apiCreateCampaign,
  apiUpdateCampaign,
  apiDeleteCampaign,
  apiGetAnalytics
};