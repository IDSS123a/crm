/**
 * IDSS CRM Configuration
 * Central configuration file for application settings
 */

export const CONFIG = {
  // API Configuration
  API: {
    BASE_URL: 'https://script.google.com/macros/s/AKfycbz1ufqH22WfX6Z8ye-eK-NAuXkduIc_5kfKK7Z53kLFAYJwiLYDfNa92ZBG93g-0wXe/exec',
    TIMEOUT: 30000,
    RETRY_ATTEMPTS: 3,
    RETRY_DELAY: 1000
  },

  // Google Sheets Configuration
  GOOGLE_SHEETS: {
    SPREADSHEET_ID: '1IMc5T_rB9w9j84P7kXS6bI_SHAFHQt5UF0M2wZz0C9o',
    SHEET_NAMES: {
      USERS: 'Users',
      LEADS: 'Leads',
      CAMPAIGNS: 'Campaigns',
      LOGS: 'ActivityLogs'
    }
  },

  // Cache Configuration
  CACHE: {
    ENABLED: true,
    TTL: 300000,
    KEYS: {
      LEADS: 'idss_crm_leads',
      CAMPAIGNS: 'idss_crm_campaigns',
      USERS: 'idss_crm_users',
      DASHBOARD: 'idss_crm_dashboard'
    }
  },

  // Authentication Configuration
  AUTH: {
    TOKEN_KEY: 'idss_token',
    USER_KEY: 'idss_user',
    SESSION_TIMEOUT: 3600000,
    REMEMBER_ME_DURATION: 604800000
  },

  // Application Settings
  APP: {
    NAME: 'IDSS CRM',
    VERSION: '1.0.0',
    ENVIRONMENT: 'production',
    DEBUG: false
  },

  // Lead Status Options
  LEAD_STATUS: {
    NEW: 'new',
    CONTACTED: 'contacted',
    QUALIFIED: 'qualified',
    CONVERTED: 'converted',
    LOST: 'lost'
  },

  // Tuition Plan Configuration
  TUITION: {
    DOMESTIC: {
      REGULAR: 5000,
      EXTENDED_STAY: 6500
    },
    FOREIGN: {
      REGULAR: 7000,
      EXTENDED_STAY: 9000
    }
  }
};

Object.freeze(CONFIG);

export default CONFIG;
