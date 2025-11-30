# Project Documentation

## Components

### `Header`
- **Description**: Displays the app's header with navigation links.
- **Usage**: Used in `App.jsx`.
- **Dependencies**: None.

### `Sidebar`
- **Description**: Displays the app's sidebar for navigation.
- **Usage**: Used in `App.jsx`.
- **Dependencies**: None.

### `LeadsTable`
- **Description**: Displays a table of leads.
- **Usage**: Used in `LeadsPage.jsx`.
- **Dependencies**: `api.js`.

---

## Pages

### `Dashboard`
- **Description**: Displays key metrics and analytics.
- **Dependencies**: `AnalyticsCard`, `CampaignCard`, `LeadsChart`.

### `LeadsPage`
- **Description**: Manages lead data with status tracking.
- **Dependencies**: `LeadsTable`, `LeadForm`.

---

## Utils

### `auth.js`
- **Description**: Handles authentication-related functions.
- **Functions**: `login`, `logout`, `isAuthenticated`.

### `api.js`
- **Description**: Contains API service functions.
- **Functions**: `fetchLeads`, `createLead`, `fetchCampaigns`.

### `cache.js`
- **Description**: Provides caching utilities.
- **Functions**: `getCache`, `setCache`.
