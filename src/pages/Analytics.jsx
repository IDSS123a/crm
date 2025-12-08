import React, { useState, useEffect } from 'react';
import { getAnalytics, getLeads } from '../utils/api';
import ErrorBoundary from '../components/ErrorBoundary';
import Layout from '../components/Layout';
import DashboardCard from '../components/DashboardCard';
import MetricsCard from '../components/MetricsCard';

export default function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const analyticsData = await getAnalytics();
        const leadsData = await getLeads();
        setAnalytics(analyticsData);
        setLeads(leadsData.data || leadsData || []);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const sourceCounts = {};
  leads.forEach(lead => {
    sourceCounts[lead.source] = (sourceCounts[lead.source] || 0) + 1;
  });

  return (
    <ErrorBoundary>
      <Layout>
        <div className="space-y-8">
          {/* Header Section */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
            <p className="text-gray-600 mt-2">Campaign performance insights</p>
          </div>

          {/* KPI Cards - 3 Columns */}
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            <DashboardCard 
              title="Total Visitors" 
              value={(analytics?.totalLeads || 0) * 2}
              icon="👀"
              color="blue"
              trend={24}
            />
            <DashboardCard 
              title="Signups" 
              value={analytics?.totalLeads || 0}
              icon="📝"
              color="green"
              trend={18}
            />
            <DashboardCard 
              title="Conversion Rate" 
              value={`${analytics?.conversionRate || 0}%`}
              icon="📈"
              color="purple"
            />
          </div>

          {/* Metrics Cards - 2 Columns */}
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
            <MetricsCard title="Leads by Source">
              <div className="space-y-4">
                {Object.entries(sourceCounts).map(([source, count]) => {
                  const percentage = (count / leads.length) * 100 || 0;
                  return (
                    <div key={source}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">{source}</span>
                        <span className="text-sm font-semibold text-gray-900">{percentage.toFixed(0)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full" 
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </MetricsCard>

            <MetricsCard title="Growth Indicators">
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Weekly</span>
                    <span className="font-bold text-green-600">+15%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Monthly</span>
                    <span className="font-bold text-blue-600">+42%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Quarterly</span>
                    <span className="font-bold text-purple-600">+128%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>
              </div>
            </MetricsCard>
          </div>
        </div>
      </Layout>
    </ErrorBoundary>
  );
}
