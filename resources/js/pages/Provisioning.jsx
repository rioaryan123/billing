import React, { useState } from 'react';
import { Save, Server, ShieldCheck } from 'lucide-react';

const Provisioning = () => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    packet: 'bronze',
    olt_ip: '10.10.10.2',
    pon_port: 'gpon-olt_1/2/1',
    onu_id: '',
    sn: '',
    vlan: '100',
    pppoe_user: '',
    pppoe_pass: '123456'
  });

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Provisioning Baru</h2>
          <p className="text-gray-500 text-sm">Input data pelanggan ke OLT & Mikrotik</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg flex items-center shadow-lg transition-all">
          <Save className="w-4 h-4 mr-2" /> Simpan & Aktifkan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: Data Pelanggan */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-700 mb-4 border-b pb-2">1. Data Pelanggan</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
              <input type="text" name="name" className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border" placeholder="Nama Pelanggan" onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
              <textarea name="address" rows="3" className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border" placeholder="Alamat pemasangan..." onChange={handleChange}></textarea>
            </div>
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Pilih Paket</label>
               <select name="packet" className="w-full border-gray-300 rounded-md shadow-sm p-2 border bg-white">
                  <option value="bronze">Bronze (10 Mbps)</option>
                  <option value="silver">Silver (20 Mbps)</option>
                  <option value="gold">Gold (50 Mbps)</option>
               </select>
            </div>
          </div>
        </div>

        {/* Card 2: Teknis OLT */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-blue-600 mb-4 border-b pb-2 flex items-center">
            <Server className="w-5 h-5 mr-2" /> Konfigurasi OLT
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase">IP OLT</label>
                  <input type="text" value={formData.olt_ip} readOnly className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-sm" />
               </div>
               <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase">PON Interface</label>
                  <input type="text" name="pon_port" className="w-full border-gray-300 rounded p-2 text-sm border" placeholder="1/2/1" onChange={handleChange} />
               </div>
            </div>
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Serial Number (SN)</label>
               <input type="text" name="sn" className="w-full border-gray-300 rounded p-2 border font-mono uppercase" placeholder="ZTEGC..." onChange={handleChange} />
            </div>
            <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                <h4 className="text-sm font-bold text-blue-800 mb-2 flex items-center"><ShieldCheck className="w-4 h-4 mr-1"/> Logika AAA</h4>
                <div className="grid grid-cols-2 gap-3">
                    <input type="text" name="pppoe_user" className="border-gray-300 rounded p-1.5 text-sm border" placeholder="Username PPPoE" onChange={handleChange}/>
                    <input type="text" name="pppoe_pass" className="border-gray-300 rounded p-1.5 text-sm border" value={formData.pppoe_pass} onChange={handleChange}/>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Provisioning;