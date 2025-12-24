const Navbar = () => {
  return (
    <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600">
          Kost<span className="text-slate-800">Finder</span>
        </div>

        {/* Menu Sederhana */}
        <div className="space-x-6 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-blue-600">Beranda</a>
          <a href="#" className="hover:text-blue-600">Cari Kost</a>
          <a href="#" className="hover:text-blue-600">Tentang</a>
        </div>

        {/* Tombol Login */}
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition">
          Masuk / Daftar
        </button>
      </div>
    </nav>
  );
};

export default Navbar;