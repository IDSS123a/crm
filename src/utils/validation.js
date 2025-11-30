/**
 * Validates email format according to RULEBOOK.md
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email format
 */
export function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

/**
 * Validates phone number format
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - True if valid phone format
 */
export function isValidPhone(phone) {
  if (!phone || typeof phone !== 'string') return true; // Phone is optional
  const cleanPhone = phone.replace(/[\s\-\(\)\+]/g, '');
  return cleanPhone.length >= 6 && cleanPhone.length <= 15 && /^\d+$/.test(cleanPhone);
}

/**
 * Validates lead data according to RULEBOOK.md validation rules
 * @param {Object} leadData - Lead data to validate
 * @returns {Object} - Validation result with valid flag and errors array
 */
export function validateLeadData(leadData) {
  const errors = [];
  const data = leadData || {};

  console.log('🔍 validateLeadData input:', JSON.parse(JSON.stringify(data)));

  // RULEBOOK.md: Lead Validation (MANDATORY)
  const name = (data.parentName || data.name || data.firstName || '').toString().trim();
  const email = (data.parentEmail || data.email || '').toString().trim();
  const phone = (data.parentPhone || data.phone || '').toString().trim();
  const country = (data.country || '').toString().trim();
  const tuitionPlan = (data.tuitionPlan || '').toString().trim();

  // ParentName: minimum 2 characters, required
  if (!name || name.length < 2) {
    errors.push({ field: 'parentName', message: 'Parent name must be at least 2 characters' });
  }

  // ParentEmail: valid email format, required
  if (!email || !isValidEmail(email)) {
    errors.push({ field: 'parentEmail', message: 'Valid parent email is required' });
  }

  // ParentPhone: optional, if provided minimum 6 characters
  if (phone && !isValidPhone(phone)) {
    errors.push({ field: 'parentPhone', message: 'Parent phone must be valid if provided' });
  }

  // Country: required, must be from predefined list
  const validCountries = ['Bosnia and Herzegovina', 'Croatia', 'Serbia', 'Montenegro', 'Slovenia', 'Other'];
  if (!country || !validCountries.includes(country)) {
    errors.push({ field: 'country', message: 'Country is required and must be from predefined list' });
  }

  // TuitionPlan: required, must match generated options
  if (!tuitionPlan) {
    errors.push({ field: 'tuitionPlan', message: 'Tuition plan is required' });
  }

  console.log('✅ Validation result:', { valid: errors.length === 0, errors });
  return { valid: errors.length === 0, errors };
}

/**
 * Sanitizes user input to prevent XSS
 * @param {string} input - Input to sanitize
 * @returns {string} - Sanitized input
 */
export function sanitizeInput(input) {
  if (typeof input !== 'string') return input;
  return input
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '')
    .trim();
}

/**
 * Validates email (alias for isValidEmail)
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid
 */
export function validateEmail(email) {
  return isValidEmail(email);
}

/**
 * Validates phone (alias for isValidPhone)
 * @param {string} phone - Phone to validate
 * @returns {boolean} - True if valid
 */
export function validatePhone(phone) {
  return isValidPhone(phone);
}

/**
 * Validates campaign data
 * @param {Object} data - Campaign data to validate
 * @returns {Object} - Validation result
 */
export function validateCampaignData(data) {
  const errors = [];
  
  if (!data.name || data.name.length < 2) {
    errors.push('Campaign name must be at least 2 characters');
  }
  
  if (!data.budget || data.budget < 0) {
    errors.push('Budget must be a positive number');
  }
  
  if (!data.startDate) {
    errors.push('Start date is required');
  }
  
  if (!data.endDate) {
    errors.push('End date is required');
  }
  
  if (data.startDate && data.endDate && new Date(data.startDate) >= new Date(data.endDate)) {
    errors.push('End date must be after start date');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    sanitized: {
      ...data,
      name: sanitizeInput(data.name),
      description: sanitizeInput(data.description || '')
    }
  };
}

// Expose validation functions globally for debugging
if (typeof window !== 'undefined') {
  window.validationDebug = {
    validateLeadData,
    validateCampaignData,
    validateEmail,
    validatePhone,
    sanitizeInput,
    isValidEmail,
    isValidPhone
  };
  console.log('🔧 Validation debug functions available: window.validationDebug');
}