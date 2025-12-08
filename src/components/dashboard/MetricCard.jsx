import React from 'react';
import DashboardCard from './DashboardCard';

export default function MetricCard({ title, value, icon, trend, color = 'blue' }) {
  const colorMap = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    purple: 'text-purple-600',
    orange: 'text-orange-600',
  };

  return (
    <DashboardCard color={color} title={title} value={value} icon={icon} trend={trend} />
  );
}
