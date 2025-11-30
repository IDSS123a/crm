import React, { useState, useEffect } from 'react';
import { apiGetAnalytics } from '../utils/api';

function Analytics() {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await apiGetAnalytics('last30days');
        setAnalyticsData(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch analytics data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-full">Učitavanje analitike...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center">{error}</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Analitika</h1>
      {analyticsData ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Ovdje će doći kartice sa podacima */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-lg font-semibold">Ukupno Leadova</h2>
            <p className="text-2xl">{analyticsData.totalLeads}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-lg font-semibold">Stopa Konverzije</h2>
            <p className="text-2xl">{analyticsData.enrollmentRate}%</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-lg font-semibold">Ukupan Prihod</h2>
            <p className="text-2xl">{analyticsData.totalRevenue} KM</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-lg font-semibold">Aktivne Kampanje</h2>
            <p className="text-2xl">{analyticsData.activeCampaigns}</p>
          </div>
        </div>
      ) : (
        <p>Nema dostupnih podataka.</p>
      )}
    </div>
  );
}

export default Analytics;
