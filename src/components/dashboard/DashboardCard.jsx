import React from 'react';

const colorMap = {
  blue: { bg: 'bg-blue-50', border: 'border-l-blue-500', text: 'text-blue-600' },
  green: { bg: 'bg-green-50', border: 'border-l-green-500', text: 'text-green-600' },
  purple: { bg: 'bg-purple-50', border: 'border-l-purple-500', text: 'text-purple-600' },
  orange: { bg: 'bg-orange-50', border: 'border-l-orange-500', text: 'text-orange-600' },
};

export default function DashboardCard({ title, value, icon, color = 'blue', trend, children }) {
  if (children) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition">
        {children}
      </div>
    );
  }

  const colors = colorMap[color];

  return (
    <div className={`${colors.bg} border-l-4 ${colors.border} rounded-xl shadow-sm p-6 hover:shadow-md transition`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className={`text-3xl font-bold mt-2 ${colors.text}`}>{value}</p>
        </div>
        {icon && <span className="text-2xl">{icon}</span>}
      </div>
      {trend && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <span className={`text-xs font-semibold ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        </div>
      )}
    </div>
  );
}
