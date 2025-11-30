# IDSS Enrollment Campaign CRM

A modern CRM system for managing enrollment campaigns with analytics dashboard.

## Features

- **Authentication System**: Secure login with JWT tokens
- **Dashboard Overview**: Real-time statistics and analytics
- **Lead Management**: Track and manage enrollment leads with CRUD operations
- **Google Sheets Integration**: Automatic synchronization of lead data to Google Sheets
- **Data Visualization**: Interactive charts showing leads and conversion trends
- **Responsive Design**: Modern UI with Tailwind CSS
- **Real-time Activity Feed**: Monitor recent actions and updates

## Demo Credentials

- Email: `admin@idss.ba`
- Password: `password123`

## Current Implementation

### Pages
- **Login Page**: Secure authentication with email/password
- **Dashboard**: Overview with key metrics (Total Leads, Conversion Rate, Active Campaigns, Revenue)
- **Leads Page**: Comprehensive lead management with status tracking

### Components
- ErrorBoundary: Global error handling
- Sidebar: Navigation menu
- Header: User information display
- StatCard: Metric cards for dashboard
- LeadsChart: Visual representation of leads and conversions
- LeadsTable: Tabular view of all leads
- Alert: Notification component

### Google Sheets Integration

The CRM is configured to sync with:
- Spreadsheet ID: `1IMc5T_rB9w9j84P7kXS6bI_SHAFHQt5UF0M2wZz0C9o`
- Sheet Format: Date | Time | Name | Email | Phone | Status | Source
- Auto-sync on lead creation/update

### Data Status
Currently using mock data for demonstration purposes. Google Sheets integration configured and ready for use.

## Technology Stack

- React 18 (Production)
- TailwindCSS
- Chart.js
- Lucide Icons
- Mock API (ready for backend integration)

## Last Updated

2025-11-11 (Google Sheets Integration Added)
