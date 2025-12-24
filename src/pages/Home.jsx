import { useState } from "react";
import Navbar from "../components/public/Navbar";
import ProductCard from "../components/public/ProductCard";
import Footer from "../components/public/Footer";

const Home = () => {
  // Static Data State (Dummy Data)
  const [kosts] = useState([
    {
      id: "1",
      name: "Kost Orange Tlogomas",
      type: "Putra",
      price: 850000,
      facilities: ["WiFi", "Kamar Mandi Dalam", "Parkir"],
      address: "Jl. Raya Tlogomas No. 50",
      description: "Kost nyaman dekat kampus, jam malam bebas.",
      image: "https://url-foto-kamar.jpg"
    },
    {
      id: "2",
      name: "Wisma Melati Indah",
      type: "Putri",
      price: 1200000,
      facilities: ["AC", "WiFi", "Dapur Bersama", "CCTV"],
      address: "Jl. Bunga Melati No. 12",
      description: "Lingkungan asri, aman, dan bersih.",
      image: "https://url-foto-kamar2.jpg"
    },
    {
      id: "3",
      name: "Kost Executive Sudirman",
      type: "Campur",
      price: 2500000,
      facilities: ["AC", "Water Heater", "TV", "Laundry"],
      address: "Jl. Jend. Sudirman Kav. 5",
      description: "Fasilitas sekelas hotel.",
      image: "https://url-foto-kamar3.jpg"
    },
    {
      id: "4",
      name: "Pondok Mahasiswa Jaya",
      type: "Putra",
      price: 600000,
      facilities: ["Kasur", "Lemari", "Kamar Mandi Luar"],
      address: "Gg. Kancil No. 88",
      description: "Harga sangat terjangkau.",
      image: "https://url-foto-kamar4.jpg"
    },
    {
      id: "5",
      name: "Paviliun Ceria",
      type: "Campur",
      price: 1500000,
      facilities: ["WiFi Kencang", "Kulkas", "Akses 24 Jam"],
      address: "Jl. Ceria Raya Blok Z",
      description: "Suasana homey.",
      image: "https://url-foto-kamar5.jpg"
    }
  ]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Rekomendasi Kost</h1>
          <p className="text-slate-500">Temukan hunian nyaman di sekitar kampusmu.</p>
        </div>

        {/* Grid Layout untuk Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kosts.map((kost) => (
            <ProductCard key={kost.id} data={kost} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Home;