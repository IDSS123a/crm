
import React, { useState, useContext, createContext } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Home, LayoutGrid, List, BarChart2, Settings, LogOut, ChevronDown, ChevronUp, Menu, X } from 'lucide-react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children, value }) => {
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    // No need to check for context here, as the consuming component will fail, which is what we want to see.
    return context;
};

// Mock icons - in a real app, you'd use an icon library like lucide-react
const HomeIcon = () => <span>🏠</span>;
const UsersIcon = () => <span>👥</span>;
const LogOutIcon = () => <span>↪️</span>;

function Sidebar({ isSidebarOpen, setIsSidebarOpen }) {
  const location = useLocation();
  const navItems = [
    { href: '/dashboard', icon: <HomeIcon />, label: 'Dashboard' },
    { href: '/leads', icon: <UsersIcon />, label: 'Leads' },
  ];

  return (
    <aside className={`w-64 bg-gray-800 text-white flex flex-col transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
      <div className="h-16 flex items-center justify-center text-2xl font-bold">
        IDSS CRM
      </div>
      <nav className="flex-1 px-4 py-4">
        <ul>
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                to={item.href}
                className={`flex items-center p-3 my-1 rounded-lg hover:bg-gray-700 ${
                  location.pathname === item.href ? 'bg-gray-900' : ''
                }`}
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

function Header({ onLogout, user, toggleSidebar }) {
  return (
    <header className="flex-1 flex items-center justify-between px-6 bg-white border-b">
      <button
        onClick={toggleSidebar}
        className="p-2 rounded-full hover:bg-gray-200 mr-4"
        title="Toggle Sidebar"
      >
        <Menu size={20} />
      </button>
      <div className="flex items-center">
        <span className="mr-4">Welcome, {user?.email || 'Guest'}</span>
        <button
          onClick={onLogout}
          className="p-2 rounded-full hover:bg-gray-200"
          title="Logout"
        >
          <LogOutIcon />
        </button>
      </div>
    </header>
  );
}

function Layout({ children, user, onLogout }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <AuthProvider value={{ user, logout: onLogout }}>
      <div className="flex h-screen bg-gray-100">
        <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header onLogout={onLogout} user={user} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 md:p-6">
            {children}
          </main>
        </div>
      </div>
    </AuthProvider>
  );
}

export default Layout;
