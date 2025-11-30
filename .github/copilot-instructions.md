# Copilot Instructions for IDSS Enrollment Campaign CRM

This document provides essential guidance for AI coding agents to be productive in this codebase. Follow these conventions and patterns to ensure consistency and alignment with the project's architecture.

---

## Project Overview

The **IDSS Enrollment Campaign CRM** is a modern CRM system designed to manage enrollment campaigns with features like analytics dashboards, lead management, and Google Sheets integration. The project uses **React 18**, **TailwindCSS**, and **Chart.js** for the frontend.

### Key Features
- **Authentication**: Secure login with JWT tokens.
- **Dashboard**: Real-time analytics and metrics.
- **Lead Management**: CRUD operations for enrollment leads.
- **Google Sheets Integration**: Automatic data synchronization.
- **Data Visualization**: Interactive charts for trends and insights.

---

## Architecture and Major Components

### Pages
- **Login Page**: Handles user authentication.
- **Dashboard**: Displays key metrics like Total Leads, Conversion Rate, and Revenue.
- **Leads Page**: Manages lead data with status tracking.

### Components
- **ErrorBoundary**: Global error handling.
- **LeadsChart**: Visualizes lead and conversion data.
- **LeadsTable**: Displays leads in a tabular format.
- **Alert**: Notification system for user feedback.

### Data Flow
- **Frontend**: React components fetch and display data.
- **Google Sheets Integration**: Lead data is synced to a Google Sheet (Spreadsheet ID: `1IMc5T_rB9w9j84P7kXS6bI_SHAFHQt5UF0M2wZz0C9o`).

---

## Developer Workflows

### Build and Run
- **Development**: Use `npm start` to run the development server.
- **Build**: Use `npm run build` to create a production build.

### Testing
- **Unit Tests**: Located in the `tests/` directory. Run tests with `npm test`.

### Debugging
- Use the `ErrorBoundary` component for catching and logging errors globally.
- Mock API is used for development; ensure backend integration is toggled off when debugging.

---

## Project-Specific Conventions

1. **Component Structure**:
   - Use functional components with hooks.
   - Place reusable components in `src/components/`.

2. **Styling**:
   - Use TailwindCSS for all styling.
   - Avoid inline styles unless necessary.

3. **Data Handling**:
   - Use `src/utils/config.js` for configuration constants.
   - Follow the Google Sheets format: `Date | Time | Name | Email | Phone | Status | Source`.

4. **Error Handling**:
   - Wrap critical components with `ErrorBoundary`.

---

## Integration Points

- **Google Sheets**:
  - Ensure the correct Spreadsheet ID is used.
  - Data auto-syncs on lead creation or update.

- **Mock API**:
  - Used for development. Replace with backend endpoints for production.

---

## Examples

### Adding a New Component
1. Create the component in `src/components/`.
2. Use TailwindCSS for styling.
3. Export the component and import it where needed.

```jsx
import React from 'react';

const NewComponent = () => {
  return <div className="p-4 bg-gray-100">Hello, World!</div>;
};

export default NewComponent;
```

### Fetching Data
Use the `fetch` API or a library like `axios` to retrieve data. Example:

```jsx
import { useEffect, useState } from 'react';

const Leads = () => {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    fetch('/api/leads')
      .then((response) => response.json())
      .then((data) => setLeads(data));
  }, []);

  return <div>{leads.length} leads found.</div>;
};
```

---

## Last Updated

2025-11-27