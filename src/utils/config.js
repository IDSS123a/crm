/**
 * Glavna konfiguracijska datoteka za IDSS CRM aplikaciju.
 * Sadrži sve konstante, postavke i pomoćne funkcije za upravljanje sesijom i API URL-ovima.
 */

// --- OSNOVNA KONFIGURACIJA ---

// ID Google Apps Scripta nakon deployanja
const GAS_SCRIPT_ID = 'AKfycbw9fmINHbkRB2LzjcSce-tz2ec_-0QyxMjLSJZ7CUKwh4JUdRp13muoDAWvtoTdTyNZ';

// URL-ovi za produkciju i lokalni proxy
const PRODUCTION_URL = `https://script.google.com/macros/s/${GAS_SCRIPT_ID}/exec`;
const PROXY_URL = 'http://localhost:3001/';

// Glavni konfiguracijski objekt
export const CONFIG = {
  API: {
    BASE_URL: '/api', // Koristi se za Vite proxy
    TIMEOUT: 30000,
  },
  GOOGLE_SHEETS: {
    SPREADSHEET_ID: '1IMc5T_rB9w9j84P7kXS6bI_SHAFHQt5UF0M2wZz0C9o',
    PRODUCTION_URL: PRODUCTION_URL,
    PROXY_URL: PROXY_URL,
  },
  AUTH: {
    TOKEN_KEY: 'idss_auth_token',
    USER_KEY: 'idss_user_data',
  },
  VALIDATION: {
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  UI: {
    ITEMS_PER_PAGE: 10,
    TOAST_DURATION: 3000,
  },
};

// --- UPRAVLJANJE SESIJOM (SESSION MANAGEMENT) ---

// Privatna varijabla za čuvanje podataka o sesiji u memoriji
let sessionData = {
  user: null,
  token: null,
};

/**
 * Postavlja podatke o sesiji (korisnik i token).
 * @param {object} user - Korisnički objekt.
 * @param {string} token - Autentifikacijski token.
 */
export function setSession(user, token) {
  sessionData = { user, token };
  // Opcionalno: spremiti u localStorage za perzistenciju
  localStorage.setItem(CONFIG.AUTH.USER_KEY, JSON.stringify(user));
  localStorage.setItem(CONFIG.AUTH.TOKEN_KEY, token);
}

/**
 * Dohvaća trenutnu sesiju.
 * @returns {object} - Objekt sa podacima o sesiji.
 */
export function getSession() {
  // Ako sesija nije u memoriji, pokušaj je učitati iz localStorage
  if (!sessionData.token) {
    const user = JSON.parse(localStorage.getItem(CONFIG.AUTH.USER_KEY));
    const token = localStorage.getItem(CONFIG.AUTH.TOKEN_KEY);
    if (user && token) {
      sessionData = { user, token };
    }
  }
  return sessionData;
}

/**
 * Briše podatke o sesiji.
 */
export function clearSession() {
  sessionData = { user: null, token: null };
  localStorage.removeItem(CONFIG.AUTH.USER_KEY);
  localStorage.removeItem(CONFIG.AUTH.TOKEN_KEY);
}

/**
 * Dohvaća trenutnog prijavljenog korisnika.
 * @returns {object|null} - Korisnički objekt ili null.
 */
export function getCurrentUser() {
  return getSession().user;
}

/**
 * Dohvaća autentifikacijski token.
 * @returns {string|null} - Token ili null.
 */
export function getAuthToken() {
  return getSession().token;
}

/**
 * Provjerava je li korisnik autentificiran.
 * @returns {boolean} - True ako je autentificiran.
 */
export function isAuthenticated() {
  const session = getSession();
  return !!(session.user && session.token);
}


// --- UPRAVLJANJE API URL-om ---

let webAppUrl = null; // Keširana vrijednost URL-a

/**
 * Određuje i vraća ispravan URL za API pozive (Proxy ili direktni GAS URL).
 * @returns {Promise<string>} - URL za API.
 */
export async function getWebAppUrl() {
  // Ako je URL već keširan, vrati ga odmah
  if (webAppUrl) return webAppUrl;

  const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

  if (isLocal) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1500); // 1.5s timeout
      const response = await fetch(`${PROXY_URL}health`, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (response.ok) {
        console.log('🔧 Koristi se lokalni proxy server.');
        webAppUrl = PROXY_URL;
        return webAppUrl;
      }
    } catch (error) {
      console.warn('⚠️ Proxy nije dostupan, prebacujem na direktni Google Apps Script URL.');
    }
  }

  // Ako nije lokalno ili proxy nije uspio, koristi produkcijski URL
  console.log('🌐 Koristi se direktni Google Apps Script URL.');
  webAppUrl = PRODUCTION_URL;
  return webAppUrl;
}

/**
 * Inicijalizira API tako što dohvaća ispravan URL.
 * Ovu funkciju treba pozvati pri pokretanju aplikacije.
 */
export async function initializeApi() {
  if (!webAppUrl) {
    await getWebAppUrl();
  }
}

/**
 * Vraća inicijalizirani API URL.
 * @returns {string} - API URL.
 */
export function getApiUrl() {
  if (!webAppUrl) {
    console.error("API nije inicijaliziran! Pozovite initializeApi() pri startu aplikacije.");
    // Fallback u slučaju da se pozove prerano
    return PRODUCTION_URL;
  }
  return webAppUrl;
}
