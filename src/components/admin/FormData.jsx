import { useState } from "react";

const FormData = ({ onAdd }) => {
  // State lokal untuk menampung inputan sementara
  const [input, setInput] = useState({
    name: "",
    address: "",
    price: "",
    type: "Putra",
    facilities: "",
  });

  // Fungsi saat mengetik di form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  // Fungsi saat tombol Simpan diklik
  const handleSubmit = (e) => {
    e.preventDefault(); // Mencegah refresh halaman
    
    // Validasi sederhana
    if (!input.name || !input.price) {
      alert("Nama Kost dan Harga wajib diisi!");
      return;
    }

    // Rapikan data sebelum dikirim ke App.jsx
    const newData = {
      name: input.name,
      address: input.address || "Alamat belum diisi",
      price: parseInt(input.price),
      type: input.type,
      // Ubah string fasilitas jadi array (dipisah koma)
      facilities: input.facilities.split(",").map((f) => f.trim()).filter((f) => f !== ""),
    };

    // Kirim data ke fungsi onAdd (yang ada di App.jsx)
    onAdd(newData);

    // Reset form jadi kosong lagi
    setInput({
      name: "",
      address: "",
      price: "",
      type: "Putra",
      facilities: "",
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
      <h2 className="text-lg font-bold mb-4 text-slate-800">Tambah Data Kost Baru</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Baris 1: Nama & Tipe */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nama Kost</label>
            <input 
              type="text" name="name" value={input.name} onChange={handleChange}
              className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
              placeholder="Contoh: Kost Bahagia" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Tipe Kost</label>
            <select 
              name="type" value={input.type} onChange={handleChange}
              className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="Putra">Putra</option>
              <option value="Putri">Putri</option>
              <option value="Campur">Campur</option>
            </select>
          </div>
        </div>

        {/* Baris 2: Harga & Alamat */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Harga per Bulan (Rp)</label>
            <input 
              type="number" name="price" value={input.price} onChange={handleChange}
              className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
              placeholder="Contoh: 850000" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Alamat Singkat</label>
            <input 
              type="text" name="address" value={input.address} onChange={handleChange}
              className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
              placeholder="Jalan, Gang, Nomor..." 
            />
          </div>
        </div>

        {/* Baris 3: Fasilitas */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Fasilitas (Pisahkan dengan koma)</label>
          <input 
            type="text" name="facilities" value={input.facilities} onChange={handleChange}
            className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
            placeholder="Contoh: WiFi, AC, Parkir Motor, Dapur" 
          />
        </div>

        {/* Tombol Simpan */}
        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white py-2 rounded-md font-bold hover:bg-blue-700 transition"
        >
          + Simpan Data Kost
        </button>
      </form>
    </div>
  );
};

export default FormData;