import React from 'react';

export default function SectionTitle({ 
  title, 
  subtitle, 
  action, 
  actionLabel 
}) {
  return (
    <div className="flex justify-between items-start mb-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">{title}</h2>
        {subtitle && <p className="text-gray-600 text-sm mt-1">{subtitle}</p>}
      </div>
      {action && (
        <button
          onClick={action}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-sm transition"
        >
          {actionLabel || 'Add New'}
        </button>
      )}
    </div>
  );
}
