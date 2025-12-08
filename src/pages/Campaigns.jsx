import React, { useState } from 'react';
import ErrorBoundary from '../components/ErrorBoundary';
import Layout from '../components/Layout';
import DashboardCard from '../components/DashboardCard';
import MetricsCard from '../components/MetricsCard';
import CampaignCard from '../components/CampaignCard';

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState([
    { id: 1, name: 'Summer Campaign', status: 'Active', leads: 45, conversions: 12, budget: 5000, progress: 65 },
    { id: 2, name: 'Winter Promotion', status: 'Active', leads: 32, conversions: 8, budget: 3000, progress: 42 },
    { id: 3, name: 'Flash Sale', status: 'Paused', leads: 28, conversions: 5, budget: 2000, progress: 28 },
  ]);
  const [newCampaign, setNewCampaign] = useState('');

  const handleCreateCampaign = () => {
    if (newCampaign.trim()) {
      setCampaigns([...campaigns, {
        id: campaigns.length + 1,
        name: newCampaign,
        status: 'Active',
        leads: 0,
        conversions: 0,
        budget: 1000,
        progress: 0
      }]);
      setNewCampaign('');
    }
  };

  const toggleStatus = (id) => {
    setCampaigns(campaigns.map(c => 
      c.id === id 
        ? { ...c, status: c.status === 'Active' ? 'Paused' : 'Active' }
        : c
    ));
  };

  const deleteCampaign = (id) => {
    setCampaigns(campaigns.filter(c => c.id !== id));
  };

  const activeCampaigns = campaigns.filter(c => c.status === 'Active').length;
  const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0);
  const totalLeads = campaigns.reduce((sum, c) => sum + c.leads, 0);

  return (
    <ErrorBoundary>
      <Layout>
        <div className="space-y-8">
          {/* Header Section */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Campaigns</h1>
            <p className="text-gray-600 mt-2">Manage enrollment campaigns</p>
          </div>

          {/* KPI Cards - 3 Columns */}
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            <DashboardCard 
              title="Active Campaigns" 
              value={activeCampaigns}
              icon="🚀"
              color="blue"
            />
            <DashboardCard 
              title="Total Budget" 
              value={`$${totalBudget.toLocaleString()}`}
              icon="💰"
              color="green"
            />
            <DashboardCard 
              title="Total Leads" 
              value={totalLeads}
              icon="👥"
              color="purple"
            />
          </div>

          {/* Create Campaign Card */}
          <MetricsCard title="Launch New Campaign">
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Campaign name..."
                value={newCampaign}
                onChange={(e) => setNewCampaign(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleCreateCampaign()}
                className="flex-1 border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleCreateCampaign}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition"
              >
                Create
              </button>
            </div>
          </MetricsCard>

          {/* Campaigns Grid - 3 Columns */}
          <div className="mt-10">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Your Campaigns</h2>
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {campaigns.map(campaign => (
                <CampaignCard
                  key={campaign.id}
                  campaign={campaign}
                  onToggleStatus={toggleStatus}
                  onDelete={deleteCampaign}
                />
              ))}
            </div>
          </div>
        </div>
      </Layout>
    </ErrorBoundary>
  );
}
