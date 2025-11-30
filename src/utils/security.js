// CSRF Token Management
let csrfToken = null;

const generateCSRFToken = () => {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};

const getCSRFToken = () => {
  if (!csrfToken) {
    csrfToken = generateCSRFToken();
    sessionStorage.setItem('csrf_token', csrfToken);
  }
  return csrfToken;
};

// Secure token storage using httpOnly cookies (when backend supports it)
const secureTokenStorage = {
  setToken: (token) => {
    // For now, use localStorage with expiration
    const tokenData = {
      token,
      expires: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
    };
    localStorage.setItem('idss_token_secure', JSON.stringify(tokenData));
  },

  getToken: () => {
    const tokenData = localStorage.getItem('idss_token_secure');
    if (!tokenData) return null;

    try {
      const parsed = JSON.parse(tokenData);
      if (Date.now() > parsed.expires) {
        localStorage.removeItem('idss_token_secure');
        return null;
      }
      return parsed.token;
    } catch {
      localStorage.removeItem('idss_token_secure');
      return null;
    }
  },

  removeToken: () => {
    localStorage.removeItem('idss_token_secure');
    localStorage.removeItem('idss_token'); // Remove old token too
  }
};

// Rate limiting for client-side
const rateLimiter = {
  requests: new Map(),
  
  canMakeRequest: (endpoint, limit = 10, window = 60000) => {
    const now = Date.now();
    const key = endpoint;
    
    if (!this.requests.has(key)) {
      this.requests.set(key, []);
    }
    
    const requests = this.requests.get(key);
    const validRequests = requests.filter(time => now - time < window);
    
    if (validRequests.length >= limit) {
      return false;
    }
    
    validRequests.push(now);
    this.requests.set(key, validRequests);
    return true;
  }
};

// Export security functions globally
window.generateCSRFToken = generateCSRFToken;
window.getCSRFToken = getCSRFToken;
window.secureTokenStorage = secureTokenStorage;
window.rateLimiter = rateLimiter;