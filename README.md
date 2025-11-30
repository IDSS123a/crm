# IDSS Enrollment Campaign CRM

## Project Overview

The **IDSS Enrollment Campaign CRM** is a modern CRM system designed to manage enrollment campaigns. It includes features like analytics dashboards, lead management, and Google Sheets integration. The project uses **React 18**, **TailwindCSS**, and **Chart.js** for the frontend.

### Key Features
- **Authentication**: Secure login with JWT tokens.
- **Dashboard**: Real-time analytics and metrics.
- **Lead Management**: CRUD operations for enrollment leads.
- **Google Sheets Integration**: Automatic data synchronization.
- **Data Visualization**: Interactive charts for trends and insights.

---

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)
- Git

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-repo/idss-enrollment-crm.git
   cd idss-enrollment-crm
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

---

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_GOOGLE_SHEET_ID=1IMc5T_rB9w9j84P7kXS6bI_SHAFHQt5UF0M2wZz0C9o
```

---

## Development Build Instructions

To start the development server:

```bash
npm start
```

The app will be available at `http://localhost:3000`.

---

## Production Build Instructions

To create a production build:

```bash
npm run build
```

The build files will be generated in the `dist/` folder.
