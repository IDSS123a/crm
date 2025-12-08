function MetricCard({ title, value, change, trend, icon }) {
  try {
    const isPositive = trend === 'up';
    
    return (
      <div className="stat-card" data-name="metric-card" data-file="components/MetricCard.js">
        <div className="flex justify-between items-start mb-4">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
            isPositive ? 'bg-green-50' : 'bg-red-50'
          }`}>
            <div className={`icon-${icon} text-xl ${
              isPositive ? 'text-green-600' : 'text-red-600'
            }`}></div>
          </div>
          {change && (
            <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
              isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              <div className={`icon-${isPositive ? 'trending-up' : 'trending-down'} text-sm`}></div>
              {change}
            </div>
          )}
        </div>
        <h3 className="text-sm font-medium text-[var(--text-secondary)] mb-1">{title}</h3>
        <p className="text-3xl font-bold text-[var(--text-primary)]">{value}</p>
      </div>
    );
  } catch (error) {
    console.error('MetricCard component error:', error);
    return null;
  }
}