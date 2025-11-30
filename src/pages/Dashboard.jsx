import React from 'react';
import { useAuth } from '../context/AuthContext'; // Named import for the hook
import AnalyticsCard from '../components/AnalyticsCard'; // Default import
import CampaignCard from '../components/CampaignCard'; // Default import
import LeadsChart from '../components/LeadsChart'; // Named import
import ErrorBoundary from '../components/ErrorBoundary.jsx';
import LeadsTable from '../components/LeadsTable';

const Dashboard = () => {
  const { user, logout } = useAuth();

  if (!user) {
    return <div>Loading user data...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnalyticsCard />
        <CampaignCard />
        <LeadsChart />
      </div>
      <button onClick={logout} className="mt-4 px-4 py-2 bg-red-500 text-white rounded">
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
