import React from 'react';

export default function KPIStatCard({ 
  title, 
  value, 
  icon, 
  trend, 
  color = 'blue',
  subtitle 
}) {
  const colorMap = {
    blue: 'border-l-blue-500 bg-gradient-to-br from-blue-50 to-blue-100',
    green: 'border-l-green-500 bg-gradient-to-br from-green-50 to-green-100',
    purple: 'border-l-purple-500 bg-gradient-to-br from-purple-50 to-purple-100',
    orange: 'border-l-orange-500 bg-gradient-to-br from-orange-50 to-orange-100',
    red: 'border-l-red-500 bg-gradient-to-br from-red-50 to-red-100'
  };

  const textColorMap = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    purple: 'text-purple-600',
    orange: 'text-orange-600',
    red: 'text-red-600'
  };

  return (
    <div className={`rounded-xl shadow-sm p-6 border-l-4 ${colorMap[color]} hover:shadow-md transition-shadow`}>
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className={`text-3xl font-bold mt-2 ${textColorMap[color]}`}>{value}</p>
          {subtitle && <p className="text-gray-500 text-xs mt-1">{subtitle}</p>}
        </div>
        {icon && <span className="text-2xl">{icon}</span>}
      </div>
      {trend && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <span className={`text-xs font-semibold ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% vs last month
          </span>
        </div>
      )}
    </div>
  );
}
