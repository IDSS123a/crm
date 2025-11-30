
import React from 'react';
import { User, LogOut } from 'lucide-react';

const Header = ({ user, onLogout }) => {
  return (
    <header className="flex items-center justify-between p-4 bg-white border-b">
      <div>
        {/* Može doći naslov stranice ovdje */}
      </div>
      <div className="flex items-center">
        <div className="mr-4 text-right">
          <p className="font-semibold text-sm text-gray-800">{user ? user.name : 'User'}</p>
          <p className="text-xs text-gray-500">{user ? user.email : 'email@example.com'}</p>
        </div>
        <button 
          onClick={onLogout}
          className="p-2 rounded-full hover:bg-gray-100 text-gray-600"
          title="Logout"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;
