// Centralized field mapping configuration
const FIELD_MAPPING = {
  LEADS: {
    GOOGLE_SHEETS_TO_APP: {
      name: 'parentName',
      email: 'parentEmail',
      phone: 'parentPhone'
    },
    APP_TO_GOOGLE_SHEETS: {
      parentName: 'name',
      parentEmail: 'email',
      parentPhone: 'phone'
    }
  },
  CAMPAIGNS: {
    GOOGLE_SHEETS_TO_APP: {
      name: 'name',
      description: 'description',
      budget: 'budget'
    },
    APP_TO_GOOGLE_SHEETS: {
      name: 'name',
      description: 'description',
      budget: 'budget'
    }
  }
};

function mapGoogleSheetsToApp(data, type) {
  const mapping = FIELD_MAPPING[type]?.GOOGLE_SHEETS_TO_APP;
  if (!mapping) return data;
  
  const mapped = { ...data };
  Object.entries(mapping).forEach(([gsField, appField]) => {
    if (data[gsField] !== undefined) {
      mapped[appField] = data[gsField];
      if (gsField !== appField) delete mapped[gsField];
    }
  });
  return mapped;
}

function mapAppToGoogleSheets(data, type) {
  const mapping = FIELD_MAPPING[type]?.APP_TO_GOOGLE_SHEETS;
  if (!mapping) return data;
  
  const mapped = { ...data };
  Object.entries(mapping).forEach(([appField, gsField]) => {
    if (data[appField] !== undefined) {
      mapped[gsField] = data[appField];
      if (appField !== gsField) delete mapped[appField];
    }
  });
  return mapped;
}

function sanitizePhoneNumber(phone) {
  if (!phone) return '';
  return String(phone).replace(/[^\d+\-\s()]/g, '').trim();
}

window.mapGoogleSheetsToApp = mapGoogleSheetsToApp;
window.mapAppToGoogleSheets = mapAppToGoogleSheets;
window.sanitizePhoneNumber = sanitizePhoneNumber;
window.FIELD_MAPPING = FIELD_MAPPING;