// Menerima props:
// data: Array berisi daftar kost (misal: [{id: 1, name: 'Kost A'}])
// onDelete: Fungsi yang dijalankan saat tombol hapus diklik
const DataTable = ({ data, onDelete }) => {
  return (

    // 1. Container Utama: Membuat tampilan seperti 'Card' (kotak putih, shadow tipis, sudut bulat)
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">

      {/* 2. Header Card: Judul Bagian */}
      <div className="p-4 border-b bg-slate-50">
        <h3 className="font-bold text-slate-700">Data Kost Terdaftar</h3>
      </div>

      {/* 3. Body Card: Area Konten */}
      <div className="p-4">
        {/* 4. Conditional Rendering (Logika IF/ELSE) */}
        {/* Cek: Apakah 'data' ada DAN jumlahnya lebih dari 0? */}
        {data && data.length > 0 ? (

          // JIKA ADA DATA: Tampilkan list (ul)
          <ul className="space-y-2">
            {/* Looping data menggunakan .map */}
            {data.map((item) => (

              // 'key={item.id}' wajib ada agar React bisa melacak perubahan list secara efisien
              <li key={item.id} className="flex justify-between items-center p-3 bg-slate-50 rounded border">
                
                {/* Nama Kost */}
                <span>{item.name}</span>

                {/* Tombol Hapus */}
                {/* onClick menggunakan arrow function () => agar tidak langsung jalan saat render */}
                <button 
                  onClick={() => onDelete(item.id)}
                  className="text-red-500 text-sm font-bold hover:underline"
                >
                  Hapus
                </button>
              </li>
            ))}
          </ul>
        ) : (

          // JIKA TIDAK ADA DATA (ELSE): Tampilkan pesan kosong
          <p className="text-center text-slate-500">Tidak ada data.</p>
        )}
      </div>
    </div>
  );
};

// Export agar komponen ini bisa di-import di file lain (misal: AdminDashboard.js)
export default DataTable;