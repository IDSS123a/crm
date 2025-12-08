import React from 'react';

export default function MetricsCard({ 
  title, 
  children,
  action,
  actionLabel
}) {
  return (
    <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {action && (
          <button
            onClick={action}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            {actionLabel || 'View All'}
          </button>
        )}
      </div>
      {children}
    </div>
  );
}
