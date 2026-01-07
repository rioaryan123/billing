import React, { useState } from 'react';
import { Search, RefreshCw, MoreVertical, Wifi, WifiOff, Save, X, Radio } from 'lucide-react';

const Customers = () => {
  // Dummy Data Pelanggan
  const [customers] = useState([
    { id: 1, name: 'Budi Santoso', package: 'Bronze Lite', address: 'Jl. Merpati No 10', sn: 'ZTEGC8273A1B', status: 'online', port: 'gpon-olt_1/3/6' },
    { id: 2, name: 'Siti Aminah', package: 'Silver Pro', address: 'Perum Grand Wisata', sn: 'ZTEGC1122334', status: 'offline', port: 'gpon-olt_1/3/6' },
    { id: 3, name: 'Toko Makmur', package: 'Gold Biz', address: 'Pasar Sentral', sn: 'ZTEGC9988776', status: 'los', port: 'gpon-olt_1/2/1' },
  ]);

  // State untuk Modal Swap Modem
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [newSn, setNewSn] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scannedDevices, setScannedDevices] = useState([]);

  // Fungsi Buka Modal
  const handleSwapClick = (customer) => {
    setSelectedCustomer(customer);
    setNewSn(''); // Reset input SN baru
    setScannedDevices([]); // Reset hasil scan
    setIsModalOpen(true);
  };

  // Simulasi Fungsi Scan ke OLT
  const handleScanOLT = () => {
    setIsScanning(true);
    // Ceritanya request ke Laravel -> OLT
    setTimeout(() => {
      setScannedDevices([
        { sn: 'ZTEGC_NEW_001', dbm: '-18.4' },
        { sn: 'ZTEGC_NEW_002', dbm: '-22.1' },
      ]);
      setIsScanning(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header Halaman */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Data Pelanggan</h2>
          <p className="text-gray-500 text-sm">Kelola pelanggan dan perangkat terpasang</p>
        </div>
        <div className="relative">
          <input type="text" placeholder="Cari nama / SN..." className="pl-10 pr-4 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500 w-64" />
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
        </div>
      </div>

      {/* Tabel Data */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 text-sm font-semibold text-gray-600">Pelanggan</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Paket & Lokasi</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Perangkat (SN)</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Status</th>
              <th className="p-4 text-sm font-semibold text-gray-600 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {customers.map((cust) => (
              <tr key={cust.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4">
                  <div className="font-medium text-gray-800">{cust.name}</div>
                  <div className="text-xs text-gray-500">ID: {cust.id}00{cust.id}</div>
                </td>
                <td className="p-4">
                  <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-medium">{cust.package}</span>
                  <div className="text-xs text-gray-500 mt-1 truncate w-40">{cust.address}</div>
                </td>
                <td className="p-4 font-mono text-sm text-gray-600">
                    {cust.sn}
                    <div className="text-xs text-gray-400 mt-0.5">{cust.port}</div>
                </td>
                <td className="p-4">
                  {cust.status === 'online' && <span className="flex items-center text-green-600 text-xs font-bold"><Wifi className="w-3 h-3 mr-1"/> Online</span>}
                  {cust.status === 'offline' && <span className="flex items-center text-gray-400 text-xs font-bold"><WifiOff className="w-3 h-3 mr-1"/> Power Off</span>}
                  {cust.status === 'los' && <span className="flex items-center text-red-500 text-xs font-bold"><WifiOff className="w-3 h-3 mr-1"/> LOS (Putus)</span>}
                </td>
                <td className="p-4 text-right">
                  <button 
                    onClick={() => handleSwapClick(cust)}
                    className="text-gray-500 hover:text-blue-600 border border-gray-200 hover:border-blue-300 px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center ml-auto"
                  >
                    <RefreshCw className="w-3 h-3 mr-2" /> Ganti Modem
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= MODAL SWAP MODEM (POPUP) ================= */}
      {isModalOpen && selectedCustomer && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
            
            {/* Modal Header */}
            <div className="bg-gray-50 p-4 border-b flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold text-gray-800">Ganti Modem (Swap)</h3>
                <p className="text-xs text-gray-500">Pelanggan: {selectedCustomer.name}</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              
              {/* Info Modem Lama (Read Only) */}
              <div className="bg-red-50 p-4 rounded-lg border border-red-100 flex justify-between items-center opacity-70">
                <div>
                    <label className="text-xs font-bold text-red-600 uppercase">Modem Lama (Rusak)</label>
                    <div className="font-mono text-gray-700 font-bold text-lg">{selectedCustomer.sn}</div>
                    <div className="text-xs text-gray-500">{selectedCustomer.port}</div>
                </div>
                <div className="bg-white p-2 rounded-full">
                    <RefreshCw className="w-5 h-5 text-red-300" />
                </div>
              </div>

              {/* Input Modem Baru */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Serial Number (SN) Modem Baru</label>
                <div className="flex space-x-2">
                    <input 
                        type="text" 
                        value={newSn}
                        onChange={(e) => setNewSn(e.target.value)}
                        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none font-mono"
                        placeholder="ZTEGC..."
                    />
                    <button 
                        onClick={handleScanOLT}
                        disabled={isScanning}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors disabled:bg-blue-400"
                    >
                        {isScanning ? (
                            <RefreshCw className="w-4 h-4 animate-spin mr-2" />
                        ) : (
                            <Search className="w-4 h-4 mr-2" />
                        )}
                        Scan OLT
                    </button>
                </div>
                <p className="text-xs text-gray-500 mt-2">*Klik "Scan OLT" untuk mencari modem unconfigured di port {selectedCustomer.port}</p>
              </div>

              {/* Hasil Scan (Jika Ada) */}
              {scannedDevices.length > 0 && (
                <div className="bg-blue-50 rounded-lg p-3 border border-blue-100 animate-in slide-in-from-top-2">
                    <p className="text-xs font-bold text-blue-700 mb-2">Ditemukan {scannedDevices.length} perangkat baru:</p>
                    <div className="space-y-2">
                        {scannedDevices.map((dev, idx) => (
                            <button 
                                key={idx}
                                onClick={() => setNewSn(dev.sn)}
                                className="w-full text-left bg-white p-2 rounded border border-blue-100 hover:border-blue-400 hover:shadow-sm flex justify-between items-center group transition-all"
                            >
                                <span className="font-mono text-sm font-bold text-gray-700">{dev.sn}</span>
                                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Sinyal: {dev.dbm} dBm</span>
                            </button>
                        ))}
                    </div>
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t bg-gray-50 flex justify-end space-x-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
              >
                Batal
              </button>
              <button 
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-lg flex items-center transition-transform active:scale-95"
                onClick={() => alert(`Mengirim perintah ke Laravel:\n\nGanti SN Lama: ${selectedCustomer.sn}\nMenjadi SN Baru: ${newSn}\n\nPerintah Telnet akan dieksekusi...`)}
              >
                <Save className="w-4 h-4 mr-2" /> Simpan & Eksekusi
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Customers;