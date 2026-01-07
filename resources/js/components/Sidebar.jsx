import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, UserPlus, Users, Server, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/' },
    { icon: UserPlus, label: 'Provisioning', to: '/provisioning' },
    { icon: Users, label: 'Data Pelanggan', to: '/customers' },
    { icon: Server, label: 'Inventory OLT', to: '/inventory' },
  ];

  return (
    <div className="h-screen w-64 bg-slate-900 text-white fixed left-0 top-0 flex flex-col shadow-2xl z-50">
      {/* Logo Area */}
      <div className="p-6 border-b border-slate-800 flex items-center space-x-3">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold">N</div>
        <div>
          <h1 className="text-xl font-bold tracking-wide">NFI Admin</h1>
          <p className="text-xs text-slate-400">ISP Management System</p>
        </div>
      </div>
      
      {/* Menu */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg transition-all duration-200 group ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50 translate-x-1' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white hover:translate-x-1'
              }`
            }
          >
            <item.icon className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-sm">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800">
        <button className="flex items-center text-slate-400 hover:text-red-400 w-full px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors text-sm">
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;