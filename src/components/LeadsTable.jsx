import React, { useEffect, useState } from "react";
import LeadsChart from "./LeadsChart.jsx";
import { getLeads } from "../utils/api.js";

const LeadsTable = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadLeads = async () => {
      try {
        const data = await getLeads();
        setLeads(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error loading leads:", err);
        setError("Failed to load leads");
      } finally {
        setLoading(false);
      }
    };

    loadLeads();
  }, []);

  if (loading) return <p className="text-center p-4">Loading leads…</p>;
  if (error) return <p className="text-center p-4 text-red-600">{error}</p>;

  return (
    <div className="p-4 space-y-6">
      {/* Optional Analytics Section */}
      <div className="bg-white shadow rounded p-4">
        <h2 className="text-xl font-semibold mb-4">Lead Statistics</h2>
        <LeadsChart />
      </div>

      {/* Leads Table */}
      <div className="bg-white shadow rounded p-4">
        <h2 className="text-xl font-semibold mb-4">Leads Table</h2>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-3 py-2 text-left">Name</th>
                <th className="border px-3 py-2 text-left">Email</th>
                <th className="border px-3 py-2 text-left">Phone</th>
                <th className="border px-3 py-2 text-left">Status</th>
                <th className="border px-3 py-2 text-left">Source</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="border px-3 py-2">{lead.name ?? "—"}</td>
                  <td className="border px-3 py-2">{lead.email ?? "—"}</td>
                  <td className="border px-3 py-2">{lead.phone ?? "—"}</td>
                  <td className="border px-3 py-2">{lead.status ?? "—"}</td>
                  <td className="border px-3 py-2">{lead.source ?? "—"}</td>
                </tr>
              ))}

              {leads.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center p-4 text-gray-500">
                    No leads found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LeadsTable;