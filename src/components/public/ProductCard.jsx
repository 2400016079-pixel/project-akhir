// Tambahkan props 'onSewa' di sini
const ProductCard = ({ name, type, price, facilities, onSewa }) => {
  return (
    <div className="bg-white border rounded-xl overflow-hidden hover:shadow-lg transition flex flex-col h-full">
      {/* (Bagian Gambar biarkan saja) */}
      <div className="h-48 bg-slate-200 flex items-center justify-center text-slate-400">
        Foto Kost
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
           {/* (Bagian Judul & Tipe biarkan saja) */}
           <div>
             <h3 className="font-bold text-lg text-slate-800">{name}</h3>
             <span className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-600">{type}</span>
           </div>
        </div>
        
        {/* (Bagian Fasilitas biarkan saja) */}
        
        <div className="mt-auto pt-4 border-t flex justify-between items-center">
          <div>
            <p className="text-xs text-slate-500">Per bulan</p>
            <p className="text-blue-600 font-bold">Rp {price?.toLocaleString()}</p>
          </div>
          
          {/* === BAGIAN PENTING: TOMBOL === */}
          <button 
            onClick={onSewa} 
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
          >
            Ajukan Sewa
          </button>
          {/* ============================= */}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;