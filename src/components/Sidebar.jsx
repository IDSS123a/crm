import React from "react";
import { useTranslation } from "react-i18next";

function Sidebar({ currentPage, onNavigate, onLogout, sheetsConnected }) {
  const { t } = useTranslation();

  try {
    // Safely parse user data from localStorage
    const userStr = localStorage.getItem('idss_user');
    const user = userStr ? JSON.parse(userStr) : { role: 'user' };
    const isAdmin = user.role === 'admin';

    const menuItems = [
      { id: 'dashboard', label: t('sidebar.dashboard'), icon: 'layout-dashboard' },
      { id: 'leads', label: t('sidebar.leads'), icon: 'users' },
      { id: 'analytics', label: t('sidebar.analytics'), icon: 'chart-bar' },
      { id: 'campaigns', label: t('sidebar.campaigns'), icon: 'megaphone' },
      ...(isAdmin ? [{ id: 'settings', label: t('sidebar.settings'), icon: 'settings' }] : []),
    ];

    return (
      <div className="w-64 bg-white border-r border-[var(--border-color)] flex flex-col" data-name="sidebar" data-file="components/Sidebar.js">
        <div className="p-6 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center">
              <img src="https://i.postimg.cc/zGfMdQfF/IDSS-Logo.png" alt="IDSS Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-[var(--text-primary)]">IDSS CRM</h1>
              <p className="text-xs text-[var(--text-secondary)]">Campaign Manager</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)} // Ensure this calls the passed function
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentPage === item.id
                  ? 'bg-[var(--primary-color)] text-white'
                  : 'text-[var(--text-secondary)] hover:bg-gray-50'
              }`}
            >
              <div className={`icon-${item.icon} text-xl`}></div>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[var(--border-color)] space-y-3">
          {sheetsConnected && (
            <div className="px-4 py-2 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
              <div className="icon-database text-sm text-green-600"></div>
              <span className="text-xs font-medium text-green-700">{t('sidebar.sheetsSynced')}</span>
            </div>
          )}
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[var(--text-secondary)] hover:bg-gray-50 transition-colors">
            <div className="icon-log-out text-xl"></div>
            <span className="font-medium">{t('sidebar.logout')}</span>
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Sidebar component error:', error);
    return null;
  }
}

export default Sidebar;