// File: src/utils/cache.js
// In-memory cache system for IDSS CRM

import { CONFIG } from '../config.js';

// In-memory cache storage
const cache = new Map();

/**
 * Set data in cache with expiration
 * @param {string} key - Cache key
 * @param {any} data - Data to cache
 * @param {number} duration - Cache duration in milliseconds
 */
export function setCachedData(key, data, duration = CONFIG.CACHE.DURATION) {
  const expiresAt = Date.now() + duration;
  cache.set(key, { data, expiresAt });
  console.log(`💾 Cached: ${key} (expires in ${duration}ms)`);
}

/**
 * Get data from cache if not expired
 * @param {string} key - Cache key
 * @returns {any|null} Cached data or null if expired/not found
 */
export function getCachedData(key) {
  const cached = cache.get(key);
  if (!cached) {
    console.log(`❌ Cache miss: ${key}`);
    return null;
  }
  if (Date.now() > cached.expiresAt) {
    console.log(`⏰ Cache expired: ${key}`);
    cache.delete(key);
    return null;
  }
  console.log(`✅ Cache hit: ${key}`);
  return cached.data;
}

/**
 * Clear specific cache key or all cache
 * @param {string|null} key - Cache key to clear, or null to clear all
 */
export function clearCache(key = null) {
  if (key) {
    cache.delete(key);
    console.log(`🗑️ Cleared cache: ${key}`);
  } else {
    cache.clear();
    console.log('🗑️ Cleared all cache');
  }
}

/**
 * Get cache statistics
 * @returns {object} Cache stats
 */
export function getCacheStats() {
  const stats = {
    size: cache.size,
    keys: Array.from(cache.keys()),
    entries: []
  };
  cache.forEach((value, key) => {
    stats.entries.push({
      key,
      expiresAt: new Date(value.expiresAt).toISOString(),
      isExpired: Date.now() > value.expiresAt
    });
  });
  return stats;
}

/**
 * Cache-aware API wrapper
 * @param {string} cacheKey - Cache key
 * @param {Function} apiFunction - API function to call
 * @param {...any} args - Arguments for API function
 * @returns {Promise<any>} API result
 */
export async function cachedApiCall(cacheKey, apiFunction, ...args) {
  const cached = getCachedData(cacheKey);
  if (cached !== null) {
    return cached;
  }
  const result = await apiFunction(...args);
  setCachedData(cacheKey, result);
  return result;
}

// Expose cache functions globally for debugging
if (typeof window !== 'undefined') {
  window.cacheDebug = {
    get: getCachedData,
    set: setCachedData,
    clear: clearCache,
    stats: getCacheStats
  };
  console.log('🔧 Cache debug functions available: window.cacheDebug');
}
