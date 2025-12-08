import React, { useState, useEffect } from 'react';
import { getLeads } from '../utils/api';
import ErrorBoundary from '../components/ErrorBoundary';
import Layout from '../components/Layout';
import LeadsChart from '../components/LeadsChart';
import DashboardCard from '../components/dashboard/DashboardCard';
import MetricCard from '../components/dashboard/MetricCard';
import SectionCard from '../components/dashboard/SectionCard';

export default function Dashboard() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const response = await getLeads();
        const leadsData = response.data || response || [];
        setLeads(Array.isArray(leadsData) ? leadsData : []);
      } catch (error) {
        console.error('Failed to fetch leads:', error);
        setLeads([]);
      } finally {
        setLoading(false);
      }
    };
    fetchLeads();
  }, []);

  const totalLeads = leads.length;
  const conversions = leads.filter(l => l.status === 'Converted').length;
  const contacted = leads.filter(l => l.status === 'Contacted').length;
  const conversionRate = totalLeads > 0 ? ((conversions / totalLeads) * 100).toFixed(1) : 0;
  
  const campaignLeads = {};
  leads.forEach(lead => {
    campaignLeads[lead.source] = (campaignLeads[lead.source] || 0) + 1;
  });

  return (
    <ErrorBoundary>
      <Layout>
        <div className="space-y-10">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 text-lg">Real-time enrollment metrics</p>
          </div>

          {/* KPI GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard title="Total Leads" value={totalLeads} icon="👥" trend={12} />
            <MetricCard title="Conversions" value={conversions} icon="✓" trend={8} />
            <MetricCard title="Conversion Rate" value={`${conversionRate}%`} icon="📊" />
            <MetricCard title="Contacted" value={contacted} icon="📞" />
          </div>

          {/* Enrollment Trends */}
          <SectionCard title="Enrollment Trends">
            <LeadsChart leads={leads} />
          </SectionCard>

          {/* Sources */}
          <SectionCard title="Leads by Source">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(campaignLeads).map(([source, count]) => (
                <li key={source} className="p-4 bg-gray-100 rounded-lg">
                  <span className="font-semibold">{source}:</span> {count}
                </li>
              ))}
            </ul>
          </SectionCard>

          {/* Recent Leads */}
          <SectionCard title="Recent Leads">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-500 border-b">
                  <th className="py-2">Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                {leads.slice(0, 8).map(lead => (
                  <tr key={lead.id} className="border-b hover:bg-gray-50">
                    <td className="py-2">{lead.name}</td>
                    <td>{lead.email}</td>
                    <td>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        lead.status === 'Converted' ? 'bg-green-100 text-green-700' :
                        lead.status === 'Contacted' ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                    <td>{lead.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </div>
      </Layout>
    </ErrorBoundary>
  );
}
