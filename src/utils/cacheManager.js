// In-memory cache system (no localStorage)
let cache = new Map();

function setCache(key, data, duration = CONFIG.CACHE.DURATION) {
  cache.set(key, {
    data,
    timestamp: Date.now(),
    duration
  });
}

function getCache(key) {
  const cached = cache.get(key);
  if (!cached) return null;
  
  const now = Date.now();
  if (now - cached.timestamp > cached.duration) {
    cache.delete(key);
    return null;
  }
  
  return cached.data;
}

function clearCache(key = null) {
  if (key) {
    cache.delete(key);
  } else {
    cache.clear();
  }
}

function getCacheStats() {
  const stats = {};
  cache.forEach((value, key) => {
    const age = Date.now() - value.timestamp;
    const remaining = Math.max(0, value.duration - age);
    stats[key] = {
      size: JSON.stringify(value.data).length,
      age: Math.round(age / 1000),
      remaining: Math.round(remaining / 1000)
    };
  });
  return stats;
}

// Cache-aware API wrapper
async function cachedApiCall(cacheKey, apiFunction, ...args) {
  const cached = getCache(cacheKey);
  if (cached) {
    console.log(`📦 Cache hit for ${cacheKey}`);
    return cached;
  }
  
  console.log(`🌐 Cache miss for ${cacheKey}, fetching...`);
  const result = await apiFunction(...args);
  setCache(cacheKey, result);
  return result;
}

window.setCache = setCache;
window.getCache = getCache;
window.clearCache = clearCache;
window.getCacheStats = getCacheStats;
window.cachedApiCall = cachedApiCall;