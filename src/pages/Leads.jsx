import React, { useState, useEffect } from 'react';
import { createLead, getLeads, deleteLead } from '../utils/api';
import ErrorBoundary from '../components/ErrorBoundary';
import Layout from '../components/Layout';
import MetricsCard from '../components/MetricsCard';

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [campaignFilter, setCampaignFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    status: 'New',
    source: 'Direct'
  });
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const response = await getLeads();
        const leadsData = response.data || response || [];
        setLeads(Array.isArray(leadsData) ? leadsData : []);
      } catch (error) {
        console.error('Failed to fetch leads:', error);
      }
    };
    fetchLeads();
  }, []);

  useEffect(() => {
    let filtered = leads;
    if (statusFilter !== 'All') {
      filtered = filtered.filter(l => l.status === statusFilter);
    }
    if (campaignFilter !== 'All') {
      filtered = filtered.filter(l => l.source === campaignFilter);
    }
    if (searchTerm) {
      filtered = filtered.filter(l => 
        l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredLeads(filtered);
  }, [leads, statusFilter, campaignFilter, searchTerm]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createLead(formData);
      setMessage({ type: 'success', text: '✓ Lead created successfully' });
      setFormData({ name: '', email: '', phone: '', status: 'New', source: 'Direct' });
      setShowForm(false);
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: `✗ Failed to create lead` });
    }
  };

  const handleDelete = async (leadId) => {
    try {
      await deleteLead(leadId);
      setLeads(leads.filter(l => l.id !== leadId));
    } catch (error) {
      setMessage({ type: 'error', text: `Failed to delete lead` });
    }
  };

  const campaigns = [...new Set(leads.map(l => l.source))];
  const statuses = [...new Set(leads.map(l => l.status))];

  return (
    <ErrorBoundary>
      <Layout>
        <div className="space-y-8">
          {/* Header Section */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Leads</h1>
            <p className="text-gray-600 mt-2">Manage {filteredLeads.length} leads in your pipeline</p>
          </div>

          {/* Search Bar Card */}
          <MetricsCard title="">
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </MetricsCard>

          {/* Filters Card - Horizontal Layout */}
          <div className="bg-white shadow-md rounded-xl p-6 grid gap-4 grid-cols-1 sm:grid-cols-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-gray-300 p-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>All Statuses</option>
              {statuses.map(s => <option key={s}>{s}</option>)}
            </select>
            <select
              value={campaignFilter}
              onChange={(e) => setCampaignFilter(e.target.value)}
              className="border border-gray-300 p-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>All Sources</option>
              {campaigns.map(c => <option key={c}>{c}</option>)}
            </select>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              {showForm ? 'Cancel' : '+ Add Lead'}
            </button>
          </div>

          {/* Create Form Card */}
          {showForm && (
            <MetricsCard title="Create New Lead">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>New</option>
                    <option>Contacted</option>
                    <option>Converted</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded-lg font-semibold hover:bg-blue-700">
                  Create Lead
                </button>
                {message && (
                  <div className={`p-3 rounded-lg text-sm ${
                    message.type === 'success' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {message.text}
                  </div>
                )}
              </form>
            </MetricsCard>
          )}

          {/* Leads Table Card */}
          <MetricsCard title={`${filteredLeads.length} Leads`}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700">Name</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700">Email</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700">Phone</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700">Source</th>
                    <th className="text-center py-3 px-4 text-xs font-semibold text-gray-700">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.map(lead => (
                    <tr key={lead.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">{lead.name}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{lead.email}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{lead.phone}</td>
                      <td className="py-3 px-4 text-sm">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          lead.status === 'Converted' ? 'bg-green-100 text-green-700' :
                          lead.status === 'Contacted' ? 'bg-blue-100 text-blue-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{lead.source}</td>
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => handleDelete(lead.id)}
                          className="text-red-600 hover:text-red-800 font-medium text-sm"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </MetricsCard>
        </div>
      </Layout>
    </ErrorBoundary>
  );
}
