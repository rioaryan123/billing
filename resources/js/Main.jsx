import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Provisioning from './pages/Provisioning';
import Customers from './pages/Customers';

// Komponen Layout Pembungkus
const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <Sidebar />
      <div className="flex-1 ml-64 transition-all duration-300">
        {/* Header Sederhana */}
        <header className="bg-white h-16 shadow-sm flex items-center px-8 justify-between sticky top-0 z-40">
           <h2 className="font-semibold text-gray-700">Sistem Manajemen ISP</h2>
           <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                AD
              </div>
              <span className="text-sm text-gray-600">Administrator</span>
           </div>
        </header>

        {/* Konten Halaman Berubah di sini */}
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default function Main() {
  return (
    <Router>
      <Layout>
        <Routes>

          <Route path="/" element={<Dashboard />} />
          <Route path="/provisioning" element={<Provisioning />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/inventory" element={<div className="p-10 text-center text-gray-500">Halaman Inventory OLT (Segera Hadir)</div>} />
        </Routes>
      </Layout>
    </Router>
  );
}