// Suppress development warnings in console
(function() {
  const originalWarn = console.warn;
  const originalError = console.error;
  
  console.warn = function(...args) {
    const message = args.join(' ');
    if (message.includes('tailwindcss.com should not be used in production') ||
        message.includes('Babel transformer') ||
        message.includes('runtime.lastError') ||
        message.includes('Google Sheets not available') ||
        message.includes('Proxy not available')) {
      return;
    }
    originalWarn.apply(console, args);
  };
  
  console.error = function(...args) {
    const message = args.join(' ');
    if (message.includes('runtime.lastError') ||
        message.includes('message channel closed') ||
        message.includes('CORS policy') ||
        message.includes('Failed to fetch') ||
        message.includes('Login failed: Error: Invalid credentials') ||
        message.includes('ERR_CONNECTION_REFUSED')) {
      return;
    }
    originalError.apply(console, args);
  };
})();