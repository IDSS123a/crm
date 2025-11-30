import React, { useEffect, useState } from 'react';
import { fetchLeads } from '../utils/api';

function LeadsTable({ isLoading, onEdit, onDelete }) {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    const loadLeads = async () => {
      const data = await fetchLeads();
      setLeads(data);
    };
    loadLeads();
  }, []);

  const getStatusColor = (status) => {
    const colors = {
      new: 'bg-blue-100 text-blue-800',
      contacted: 'bg-yellow-100 text-yellow-800',
      qualified: 'bg-purple-100 text-purple-800',
      converted: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (isLoading) {
    return <div className="card text-center py-8">Loading leads...</div>;
  }

  if (!leads || leads.length === 0) {
    return (
      <div className="card text-center py-8">
        <p className="text-[var(--text-secondary)]">No leads found. Add your first lead to get started.</p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden" data-name="leads-table" data-file="components/LeadsTable.js">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-[var(--border-color)]">
            <tr>
              <th className="px-3 py-2 text-left text-xs font-medium text-[var(--text-secondary)] uppercase">Date</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-[var(--text-secondary)] uppercase">Name</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-[var(--text-secondary)] uppercase">Email</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-[var(--text-secondary)] uppercase">Phone</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-[var(--text-secondary)] uppercase">Country</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-[var(--text-secondary)] uppercase">Status</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-[var(--text-secondary)] uppercase">Source</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-[var(--text-secondary)] uppercase">Tuition</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-[var(--text-secondary)] uppercase">Planned</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-[var(--text-secondary)] uppercase">Actual</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-[var(--text-secondary)] uppercase">Extended</th>
              <th className="px-3 py-2 text-left text-xs font-medium text-[var(--text-secondary)] uppercase">Ext. Amount</th>
              <th className="px-3 py-2 text-right text-xs font-medium text-[var(--text-secondary)] uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-color)]">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-gray-50">
                <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{lead.date || '-'}</td>
                <td className="px-3 py-2 text-sm font-medium text-[var(--text-primary)]">{lead.parentName || lead.name || '-'}</td>
                <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{lead.parentEmail || lead.email || '-'}</td>
                <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{lead.parentPhone || lead.phone || '-'}</td>
                <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{lead.country || '-'}</td>
                <td className="px-3 py-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(lead.status)}`}>
                    {lead.status}
                  </span>
                </td>
                <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{lead.source || '-'}</td>
                <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{lead.tuitionPlan || '-'}</td>
                <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{lead.plannedRevenue || 0} KM</td>
                <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{lead.actualRevenue || 0} KM</td>
                <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{lead.extendedStay ? 'Da' : 'Ne'}</td>
                <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{lead.extendedStay ? (lead.extendedStayAmount || 2000) + ' KM' : '-'}</td>
                <td className="px-3 py-2 text-right">
                  <div className="flex justify-end gap-1">
                    <button onClick={() => onEdit && onEdit(lead)} className="p-2 hover:bg-blue-50 rounded-lg border border-blue-200" title="Edit Lead">
                      <span className="text-blue-600 text-xs font-medium">Edit</span>
                    </button>
                    <button onClick={() => {
                      // FIX-03: DELETE SYNC BUG - Validate ID before delete
                      if (!lead.id) {
                        console.error('FIX-03: Cannot delete lead - ID is undefined:', lead);
                        alert('Error: Cannot delete lead - ID is missing. Please refresh and try again.');
                        return;
                      }
                      onDelete && onDelete(lead.id);
                    }} className="p-2 hover:bg-red-50 rounded-lg border border-red-200" title="Delete Lead">
                      <span className="text-red-600 text-xs font-medium">Delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LeadsTable;