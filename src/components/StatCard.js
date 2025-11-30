function StatCard({ title, value, icon, trend }) {
  try {
    return (
      <div className="stat-card" data-name="stat-card" data-file="components/StatCard.js">
        <div className="flex justify-between items-start mb-4">
          <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
            <div className={`icon-${icon} text-xl text-[var(--primary-color)]`}></div>
          </div>
          {trend && (
            <span className="text-sm font-medium text-[var(--success-color)]">{trend}</span>
          )}
        </div>
        <h3 className="text-sm font-medium text-[var(--text-secondary)] mb-1">{title}</h3>
        <p className="text-2xl font-bold text-[var(--text-primary)]">{value}</p>
      </div>
    );
  } catch (error) {
    console.error('StatCard component error:', error);
    return null;
  }
}