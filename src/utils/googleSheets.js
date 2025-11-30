// Google Sheets integration for IDSS CRM

import { CONFIG } from './config.js';

// Google Apps Script Web App URL
const GAS_SCRIPT_ID = 'AKfycbw9fmINHbkRB2LzjcSce-tz2ec_-0QyxMjLSJZ7CUKwh4JUdRp13muoDAWvtoTdTyNZ'; // TODO: Update with actual deployed script ID
const PRODUCTION_URL = 'https://script.google.com/macros/s/AKfycbw9fmINHbkRB2LzjcSce-tz2ec_-0QyxMjLSJZ7CUKwh4JUdRp13muoDAWvtoTdTyNZ/exec';
const PROXY_URL = 'http://localhost:3001/';

// Determine which URL to use based on environment
const isDevelopment = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
const API_URL = isDevelopment ? PROXY_URL : PRODUCTION_URL;

// Spreadsheet ID
const SPREADSHEET_ID = '1IMc5T_rB9w9j84P7kXS6bI_SHAFHQt5UF0M2wZz0C9o';

console.log('🌐 Google Sheets API URL:', API_URL);
console.log('🔧 Environment:', isDevelopment ? 'Development (using proxy)' : 'Production');

/**
 * Makes a request to Google Apps Script
 * @param {string} action - Action to perform (get, create, update, delete)
 * @param {Object} data - Data to send
 * @returns {Promise<Object>} - Response from Google Apps Script
 */
export async function callGoogleAppsScript(action, data = {}) {
  try {
    console.log(`📤 Calling Google Apps Script: ${action}`, data);
    
    const requestBody = {
      action,
      ...data,
      timestamp: new Date().toISOString()
    };

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
      mode: 'cors'
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log(`📥 Google Apps Script response:`, result);
    
    return result;
  } catch (error) {
    console.error('❌ Google Apps Script error:', error);
    throw error;
  }
}

/**
 * Loads leads from Google Sheets
 * @returns {Promise<Array>} - Array of leads
 */
export async function loadFromGoogleSheets() {
  try {
    console.log('📋 Loading leads from Google Sheets...');
    const response = await callGoogleAppsScript('getLeads');
    
    if (response.success && Array.isArray(response.data)) {
      console.log(`✅ Loaded ${response.data.length} leads from Google Sheets`);
      return response.data;
    }
    
    console.warn('⚠️ No leads data in response, returning empty array');
    return [];
  } catch (error) {
    console.error('❌ Failed to load from Google Sheets:', error);
    return [];
  }
}

/**
 * Saves a lead to Google Sheets
 * @param {Object} leadData - Lead data to save
 * @returns {Promise<Object>} - Save result
 */
export async function saveToGoogleSheets(leadData) {
  try {
    console.log('💾 Saving lead to Google Sheets...', leadData);
    const response = await callGoogleAppsScript('createLead', { lead: leadData });
    
    if (response.success) {
      console.log('✅ Lead saved successfully');
      return { success: true, data: response.data };
    }
    
    throw new Error(response.error || 'Failed to save lead');
  } catch (error) {
    console.error('❌ Failed to save to Google Sheets:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Updates a lead in Google Sheets
 * @param {string|number} leadId - Lead ID
 * @param {Object} leadData - Updated lead data
 * @returns {Promise<Object>} - Update result
 */
export async function updateInGoogleSheets(leadId, leadData) {
  try {
    console.log('✏️ Updating lead in Google Sheets...', leadId, leadData);
    const response = await callGoogleAppsScript('updateLead', { 
      leadId, 
      lead: leadData 
    });
    
    if (response.success) {
      console.log('✅ Lead updated successfully');
      return { success: true, data: response.data };
    }
    
    throw new Error(response.error || 'Failed to update lead');
  } catch (error) {
    console.error('❌ Failed to update in Google Sheets:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Deletes a lead from Google Sheets
 * @param {string|number} leadId - Lead ID
 * @returns {Promise<Object>} - Delete result
 */
export async function deleteFromGoogleSheets(leadId) {
  try {
    console.log('🗑️ Deleting lead from Google Sheets...', leadId);
    const response = await callGoogleAppsScript('deleteLead', { leadId });
    
    if (response.success) {
      console.log('✅ Lead deleted successfully');
      return { success: true };
    }
    
    throw new Error(response.error || 'Failed to delete lead');
  } catch (error) {
    console.error('❌ Failed to delete from Google Sheets:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Tests connection to Google Sheets
 * @returns {Promise<boolean>} - True if connection successful
 */
export async function testGoogleSheetsConnection() {
  try {
    console.log('🔌 Testing Google Sheets connection...');
    const response = await callGoogleAppsScript('ping');
    
    if (response.success) {
      console.log('✅ Google Sheets connection successful');
      return true;
    }
    
    console.warn('⚠️ Google Sheets connection failed:', response);
    return false;
  } catch (error) {
    console.error('❌ Google Sheets connection error:', error);
    return false;
  }
}

// ============================================
// BACKWARD COMPATIBILITY EXPORTS
// ============================================

/**
 * Legacy alias for callGoogleAppsScript
 * @deprecated Use callGoogleAppsScript instead
 */
export async function callGAS(action, params = {}) {
  console.warn('⚠️ callGAS is deprecated, use callGoogleAppsScript instead');
  return callGoogleAppsScript(action, params);
}

/**
 * Legacy alias for saveToGoogleSheets
 * @deprecated Use saveToGoogleSheets instead
 */
export async function syncToGoogleSheets(leadData, isUpdate = false) {
  console.warn('⚠️ syncToGoogleSheets is deprecated, use saveToGoogleSheets or updateInGoogleSheets instead');
  if (isUpdate && leadData.id) {
    return updateInGoogleSheets(leadData.id, leadData);
  }
  return saveToGoogleSheets(leadData);
}

/**
 * Legacy alias for updateInGoogleSheets
 * @deprecated Use updateInGoogleSheets instead
 */
export async function updateLeadInGoogleSheets(leadData) {
  console.warn('⚠️ updateLeadInGoogleSheets is deprecated, use updateInGoogleSheets instead');
  return updateInGoogleSheets(leadData.id, leadData);
}

/**
 * Legacy alias for deleteFromGoogleSheets
 * @deprecated Use deleteFromGoogleSheets instead
 */
export async function deleteLeadFromGoogleSheets(leadId) {
  console.warn('⚠️ deleteLeadFromGoogleSheets is deprecated, use deleteFromGoogleSheets instead');
  return deleteFromGoogleSheets(leadId);
}

/**
 * Legacy function - returns Web App URL
 * @deprecated URL is now internal constant
 */
export async function getWebAppUrl() {
  console.warn('⚠️ getWebAppUrl is deprecated, URL is managed internally');
  return API_URL;
}

/**
 * Legacy initialization function
 * @deprecated No initialization needed
 */
export async function initGoogleSheets() {
  console.warn('⚠️ initGoogleSheets is deprecated, no initialization needed');
  return testGoogleSheetsConnection();
}

// Campaign-related legacy functions
export async function syncCampaignToGoogleSheets(campaignData) {
  console.warn('⚠️ Campaign sync not yet implemented');
  return { success: false, error: 'Campaign sync not implemented' };
}

export async function updateCampaignInGoogleSheets(campaignData) {
  console.warn('⚠️ Campaign update not yet implemented');
  return { success: false, error: 'Campaign update not implemented' };
}

export async function deleteCampaignFromGoogleSheets(campaignId) {
  console.warn('⚠️ Campaign delete not yet implemented');
  return { success: false, error: 'Campaign delete not implemented' };
}

export async function loadCampaignsFromGoogleSheets() {
  console.warn('⚠️ Campaign loading not yet implemented');
  return [];
}

// User-related legacy functions
export async function loadUsersFromGoogleSheets() {
  console.warn('⚠️ User loading not yet implemented');
  return [];
}

export async function loginUserFromGoogleSheets(email, password) {
  console.warn('⚠️ User login not yet implemented');
  return { success: false, error: 'User login not implemented' };
}

export async function createUserInGoogleSheets(userData) {
  console.warn('⚠️ User creation not yet implemented');
  return { success: false, error: 'User creation not implemented' };
}

export async function deleteUserFromGoogleSheets(userId) {
  console.warn('⚠️ User deletion not yet implemented');
  return { success: false, error: 'User deletion not implemented' };
}

export async function logActivityToGoogleSheets(activityData) {
  console.warn('⚠️ Activity logging not yet implemented');
  return { success: false, error: 'Activity logging not implemented' };
}

// Data parsing legacy functions
export function parseSheetData(data) {
  console.warn('⚠️ parseSheetData is deprecated, data is parsed automatically');
  return data;
}

export function parseCampaignSheetData(data) {
  console.warn('⚠️ parseCampaignSheetData is deprecated, data is parsed automatically');
  return data;
}

export function parseUserSheetData(data) {
  console.warn('⚠️ parseUserSheetData is deprecated, data is parsed automatically');
  return data;
}

// Expose Google Sheets functions globally for debugging
if (typeof window !== 'undefined') {
  window.googleSheetsDebug = {
    callGoogleAppsScript,
    loadFromGoogleSheets,
    saveToGoogleSheets,
    updateInGoogleSheets,
    deleteFromGoogleSheets,
    testConnection: testGoogleSheetsConnection,
    getApiUrl: () => API_URL,
    getEnvironment: () => isDevelopment ? 'development' : 'production',
    // Legacy functions
    callGAS,
    syncToGoogleSheets,
    updateLeadInGoogleSheets,
    deleteLeadFromGoogleSheets,
    getWebAppUrl,
    initGoogleSheets,
    // Campaign functions
    syncCampaignToGoogleSheets,
    updateCampaignInGoogleSheets,
    deleteCampaignFromGoogleSheets,
    loadCampaignsFromGoogleSheets,
    // User functions
    loadUsersFromGoogleSheets,
    loginUserFromGoogleSheets,
    createUserInGoogleSheets,
    deleteUserFromGoogleSheets,
    logActivityToGoogleSheets,
    // Parser functions
    parseSheetData,
    parseCampaignSheetData,
    parseUserSheetData
  };
  console.log('🔧 Google Sheets debug functions available: window.googleSheetsDebug');
}

console.log('✅ Google Sheets module loaded with backward compatibility');