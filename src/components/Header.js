import React from 'react';
import { useTranslation } from "react-i18next";
import { initGoogleSheets } from './googleSheets';

function Header({ sheetsConnected, setSheetsConnected, language, onLanguageChange, theme, onThemeChange }) {
  const { t } = useTranslation();

  try {
    const userStr = localStorage.getItem('idss_user');
    const user = userStr ? JSON.parse(userStr) : { name: 'User' };
    const [showProfileMenu, setShowProfileMenu] = React.useState(false);

    const handleSyncSheets = async () => {
      try {
        await initGoogleSheets();
        console.log('Connected to Google Sheets');
      } catch (err) {
        console.error('Failed to connect Google Sheets', err);
      }
    };

    const handleLanguageChange = (lang) => {
      onLanguageChange(lang);
      setShowProfileMenu(false);
    };

    const handleThemeToggle = () => {
      const newTheme = theme === 'light' ? 'dark' : 'light';
      onThemeChange(newTheme);
    };

    const handleLogout = () => {
      localStorage.removeItem('idss_token');
      localStorage.removeItem('idss_user');
      window.location.reload();
    };

    return (
      <header className="bg-white border-b border-[var(--border-color)] px-6 py-4" data-name="header" data-file="components/Header.js">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">{t('header.welcome', language)}, {user.name}</h2>
            <p className="text-sm text-[var(--text-secondary)]">{t('header.subtitle', language)}</p>
          </div>
          <div className="flex items-center gap-4">
            {!sheetsConnected && (
              <button onClick={handleSyncSheets} className="btn btn-secondary text-sm">
                <div className="icon-database text-lg"></div>
                {t('header.connectSheets', language)}
              </button>
            )}
            <button className="relative p-2 hover:bg-gray-100 rounded-lg">
              <div className="icon-bell text-xl text-[var(--text-secondary)]"></div>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="relative">
              <div className="p-4">
                <p className="font-semibold text-[var(--text-primary)]">{user.name}</p>
                <p className="text-xs text-[var(--text-secondary)]">{user.email}</p>
              </div>
              <div className="shadow-lg border border-[var(--border-color)] py-2 z-50">
                <div className="py-1">
                  <div className="px-4 py-2">Profile content here</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}

export default Header;