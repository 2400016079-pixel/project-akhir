const AdminHeader = () => {
  return (
    // 1. Container Header Utama
    // 'sticky top-0': Membuat header nempel di atas saat discroll
    // 'z-40': Memastikan header berada di lapisan atas konten lain
    // 'justify-between': Memisahkan konten kiri (Judul) dan kanan (Profil)
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-40">
      
      {/* 2. Bagian KIRI: Judul dan Versi */}
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-bold text-slate-800">Admin Dashboard</h1>

        {/* Badge versi v1.0 dengan background abu-abu muda */}
        <span className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-500">v1.0</span>
      </div>

      {/* 3. Bagian KANAN: Informasi User */}
      <div className="flex items-center gap-4">

        {/* Teks Nama & Email */}
        {/* 'hidden sm:block': Di HP (layar kecil) ini Hilang/Hidden. Muncul hanya di layar Tablet/PC (sm ke atas) */}
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-slate-700">Admin Kost</p>
          <p className="text-xs text-slate-500">admin@kostfinder.com</p>
        </div>

        {/* Lingkaran Avatar Foto Profil */}
        {/* 'rounded-full': Membuat kotak menjadi bulat sempurna */}
        {/* 'overflow-hidden': Memotong gambar/svg yang keluar dari lingkaran */}
        <div className="h-10 w-10 rounded-full bg-slate-200 overflow-hidden border border-slate-300">

           {/* Placeholder Icon (Gambar orang default jika belum ada foto) */}
           <svg className="h-full w-full text-slate-400" fill="currentColor" viewBox="0 0 24 24">
             <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
           </svg>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;