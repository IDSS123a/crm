
// TODO: Replace with your actual Google Apps Script Web App URL
const WEB_APP_URL = "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec";

export function getWebAppUrl() {
  return WEB_APP_URL;
}

/**
 * Stores a new Google Apps Script Web App URL in localStorage.
 * @param {string} url The new Web App URL to store.
 */
export function setWebAppUrl(url) {
  try {
    localStorage.setItem(WEB_APP_URL_KEY, url);
  } catch (error) {
    console.error('Could not save Web App URL to localStorage.', error);
  }
}
