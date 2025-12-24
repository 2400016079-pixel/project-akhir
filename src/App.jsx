import { useState } from "react";
import Navbar from "./components/public/Navbar";
import Footer from "./components/public/Footer";
import ProductCard from "./components/public/ProductCard";
import AdminHeader from "./components/admin/AdminHeader";
import DataTable from "./components/admin/DataTable";
import FormData from "./components/admin/FormData";

function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [notification, setNotification] = useState(null);

  const [kosts, setKosts] = useState([
    { id: 1, name: "Kost Orange Tlogomas", type: "Putra", price: 850000, facilities: ["WiFi", "Kamar Mandi Dalam"], address: "Jl. Raya Tlogomas No. 50" },
    { id: 2, name: "Wisma Melati Indah", type: "Putri", price: 1200000, facilities: ["AC", "WiFi", "Dapur"], address: "Jl. Bunga Melati No. 12" },
    { id: 3, name: "Kost Executive Sudirman", type: "Campur", price: 2500000, facilities: ["AC", "Water Heater", "TV"], address: "Jl. Jend. Sudirman Kav. 5" },
  ]);

  // Fungsi Helper Notifikasi
  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // --- LOGIC HAPUS DATA ---
  const handleDelete = (id) => {
    console.log(`[ADMIN] Menghapus data ID: ${id}`);
    showNotification(`Data ID ${id} berhasil dihapus!`, "error");
    setKosts(kosts.filter((item) => item.id !== id));
  };

  // --- LOGIC TAMBAH DATA (BARU) ---
  const handleAddKost = (newKost) => {
    const dataBaru = {
      ...newKost,
      id: Date.now(), // Bikin ID unik pakai waktu sekarang
    };
    
    // Masukkan ke state (List Kost)
    setKosts([...kosts, dataBaru]);
    
    console.log("[ADMIN] Menambah Data Baru:", dataBaru);
    showNotification(`Berhasil menambahkan "${newKost.name}"`, "success");
  };

  const handleSewa = (namaKost) => {
    console.log(`[USER] Memilih kost: ${namaKost}`);
    showNotification(`Permintaan sewa untuk "${namaKost}" terkirim!`, "success");
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans relative">
      
      {/* NOTIFIKASI TOAST */}
      {notification && (
        <div className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-[100] px-6 py-3 rounded-lg shadow-2xl transition-all duration-300 animate-bounce
          ${notification.type === 'error' ? 'bg-red-500' : 'bg-green-600'} text-white font-medium flex items-center gap-2`}
        >
          <span>{notification.type === 'error' ? '🗑️' : '✅'}</span>
          {notification.message}
        </div>
      )}

      {/* TOMBOL GANTI MODE */}
      <button
        onClick={() => setIsAdminMode(!isAdminMode)}
        className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-5 py-3 rounded-full shadow-xl font-bold border-2 border-slate-700 hover:scale-105 transition"
      >
        {isAdminMode ? "👤 Mode User" : "🛠️ Mode Admin"}
      </button>

      {isAdminMode ? (
        // === MODE ADMIN ===
        <>
          <AdminHeader />
          <main className="p-6 max-w-7xl mx-auto space-y-6">
            {/* KITA PASANG KABEL (PROPS) onAdd DI SINI */}
            <FormData onAdd={handleAddKost} />
            <DataTable data={kosts} onDelete={handleDelete} />
          </main>
        </>
      ) : (
        // === MODE USER ===
        <>
          <Navbar />
          <main className="max-w-7xl mx-auto p-6 min-h-[80vh]">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-slate-800">Rekomendasi Kost</h1>
              <p className="text-slate-500 mt-2">Temukan hunian nyaman di sekitar kampusmu.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {kosts.map((item) => (
                <ProductCard 
                  key={item.id}
                  {...item} 
                  onSewa={() => handleSewa(item.name)} 
                />
              ))}
            </div>
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;