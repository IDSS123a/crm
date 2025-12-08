import React from 'react';

export default function CampaignCard({ 
  campaign,
  onToggleStatus,
  onDelete
}) {
  return (
    <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="text-lg font-semibold text-gray-900">{campaign.name}</h4>
          <p className="text-sm text-gray-600 mt-1">Budget: ${campaign.budget?.toLocaleString()}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
          campaign.status === 'Active' ? 'bg-green-100 text-green-700' :
          campaign.status === 'Paused' ? 'bg-yellow-100 text-yellow-700' :
          'bg-gray-100 text-gray-700'
        }`}>
          {campaign.status}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 py-4 border-y border-gray-200">
        <div className="text-center">
          <p className="text-xs text-gray-600">Leads</p>
          <p className="font-bold text-lg">{campaign.leads}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-600">Conversions</p>
          <p className="font-bold text-lg">{campaign.conversions}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-600">Rate</p>
          <p className="font-bold text-lg">
            {campaign.leads > 0 ? ((campaign.conversions / campaign.leads) * 100).toFixed(0) : 0}%
          </p>
        </div>
      </div>

      {campaign.progress !== undefined && (
        <div className="mt-4">
          <div className="flex justify-between mb-2">
            <span className="text-xs font-medium text-gray-700">Progress</span>
            <span className="text-xs font-semibold">{campaign.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all" 
              style={{ width: `${campaign.progress}%` }}
            ></div>
          </div>
        </div>
      )}

      <div className="flex gap-2 mt-4">
        <button
          onClick={() => onToggleStatus(campaign.id)}
          className={`flex-1 px-3 py-2 rounded font-medium text-sm transition ${
            campaign.status === 'Active' 
              ? 'bg-red-100 text-red-600 hover:bg-red-200' 
              : 'bg-green-100 text-green-600 hover:bg-green-200'
          }`}
        >
          {campaign.status === 'Active' ? 'Pause' : 'Resume'}
        </button>
        <button 
          onClick={() => onDelete(campaign.id)}
          className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded font-medium text-sm hover:bg-gray-300"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
