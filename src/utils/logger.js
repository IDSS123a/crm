
export const logError = (message, error) => {
  console.error(`ERROR: ${message}`, error);
  // You could add more sophisticated logging here, e.g., sending to a logging service
};

export const logInfo = (message, data) => {
  console.info(`INFO: ${message}`, data);
};

export const logWarn = (message, data) => {
  console.warn(`WARN: ${message}`, data);
};
