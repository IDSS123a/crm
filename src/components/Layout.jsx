import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function Sidebar({ isOpen }) {
  const location = useLocation();
  const items = [
    { href: "/dashboard", label: "Dashboard", icon: "🏠" },
    { href: "/leads", label: "Leads", icon: "👥" },
    { href: "/analytics", label: "Analytics", icon: "📊" },
    { href: "/campaigns", label: "Campaigns", icon: "🎯" },
  ];

  return (
    <aside
      className={`bg-gradient-to-b from-gray-800 to-gray-900 text-white w-64 p-4 transition-all fixed h-screen left-0 top-0 z-40 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      } md:translate-x-0 md:relative`}
    >
      <h1 className="text-2xl font-bold mb-8">IDSS CRM</h1>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              to={item.href}
              className={`flex items-center p-3 rounded-lg transition ${
                location.pathname === item.href
                  ? "bg-blue-600 font-semibold"
                  : "hover:bg-gray-700"
              }`}
            >
              <span className="mr-3 text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function Header({ toggle, onLogout }) {
  const { user } = useAuth();

  return (
    <header className="flex items-center justify-between p-6 bg-white border-b border-gray-200 shadow-sm sticky top-0 z-30">
      <button
        onClick={toggle}
        className="p-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition md:hidden"
        title="Toggle Sidebar"
      >
        ☰
      </button>
      <div className="flex-1"></div>
      <div className="flex items-center gap-6">
        <span className="text-gray-700">
          Welcome,{" "}
          <span className="font-semibold">{user?.email || "Guest"}</span>
        </span>
        {user && (
          <button
            onClick={onLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium"
            title="Logout"
          >
            Logout
          </button>
        )}
      </div>
    </header>
  );
}

export default function Layout({ children }) {
  const { logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={open} />
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setOpen(false)}
        ></div>
      )}
      <div className="flex flex-col flex-1 overflow-hidden w-full">
        <Header toggle={() => setOpen(!open)} onLogout={logout} />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-6 py-8">{children}</div>
        </main>
      </div>
    </div>
  );
}