
import { getWebAppUrl } from './settings';

/**
 * Calls a Google Apps Script function using JSONP.
 * @param {string} action - The name of the function to call in the Apps Script.
 * @param {object} params - An object with parameters for the function.
 * @returns {Promise<any>} - A promise that resolves with the data from the Apps Script.
 */
export function callGAS(action, params = {}) {
  return new Promise(async (resolve, reject) => {
    const webAppUrl = await getWebAppUrl();
    if (!webAppUrl) {
      return reject(new Error("Google Web App URL is not configured."));
    }

    // Create a unique callback function name to avoid conflicts
    const callbackName = 'jsonp_callback_' + Math.round(100000 * Math.random());

    // Attach the callback function to the window object
    window[callbackName] = function(data) {
      // Clean up: remove the script tag and the callback function
      delete window[callbackName];
      document.body.removeChild(script);
      resolve(data);
    };

    // Build the URL with parameters
    const urlParams = new URLSearchParams({
      ...params,
      action: action,
      callback: callbackName,
    });
    const script = document.createElement('script');
    script.src = `${webAppUrl}?${urlParams.toString()}`;

    // Handle errors
    script.onerror = () => {
      // Clean up on error
      delete window[callbackName];
      document.body.removeChild(script);
      reject(new Error('Failed to load script for Google Apps Script call. Check CORS or URL.'));
    };

    // Append the script to the body to trigger the request
    document.body.appendChild(script);

    // Timeout to prevent hanging requests
    setTimeout(() => {
      if (window[callbackName]) {
        reject(new Error('Google Apps Script call timed out.'));
      }
    }, 10000); // 10-second timeout
  });
}
