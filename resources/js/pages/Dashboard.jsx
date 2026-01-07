import React from 'react';
import { Users, Activity, Router, AlertTriangle } from 'lucide-react';

const StatCard = ({ title, value, sub, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start space-x-4 hover:shadow-md transition-shadow">
    <div className={`p-3 rounded-lg ${color} text-white shadow-lg`}>
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <p className="text-sm text-gray-500 font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-gray-800 mt-1">{value}</h3>
      <p className="text-xs text-gray-400 mt-1">{sub}</p>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Ringkasan Jaringan</h2>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Pelanggan" value="1,245" sub="+12 bulan ini" icon={Users} color="bg-blue-500" />
        <StatCard title="Online (OLT)" value="1,180" sub="94% Uptime" icon={Activity} color="bg-green-500" />
        <StatCard title="Offline / Los" value="65" sub="Perlu pengecekan" icon={AlertTriangle} color="bg-red-500" />
        <StatCard title="Total Traffic" value="4.2 Gbps" sub="Peak Usage" icon={Router} color="bg-purple-500" />
      </div>

      {/* Content Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-80 flex items-center justify-center text-gray-400">
           Chart Traffic Mikrotik (Realtime) akan muncul di sini
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-80 flex items-center justify-center text-gray-400">
           Log Aktivitas Terbaru
        </div>
      </div>
    </div>
  );
};

export default Dashboard;