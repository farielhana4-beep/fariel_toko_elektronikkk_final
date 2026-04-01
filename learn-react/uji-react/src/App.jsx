// src/App.jsx
import { useState } from 'react'
import Login from './components/Login'
import ProductCard from './components/ProductCard'
import './App.css'

// --- 1. IMPORT SEMUA GAMBAR DARI FOLDER ASSETS ---
import logoP from './assets/logo_p-removebg-preview.png'
import ipulImg from './assets/ipul.jpeg'
import sawitImg from './assets/sawit.jpeg'
import karbitImg from './assets/gerombolan karbit.jpeg'
import jumatanImg from './assets/jumatan.jpeg'
import kingImg from './assets/king.jpeg'
import faizImg from './assets/fotonya faiz.jpeg' // Software penjebol pake ini
import bahlilImg from './assets/bahlil.jpeg'
import doksliImg from './assets/mata doksli.jpeg'
import coklatImg from './assets/coklat.jpeg'
import sundaImg from './assets/sunda.jpeg'

function App() {
  const [user, setUser] = useState(null)
  const [keranjang, setKeranjang] = useState([]) 

  // --- 2. DAFTAR BARANG (10 PRODUK SPESIAL) ---
  const products = [
    { 
      id: 1, 
      nama: "Selusin Pesilat (Rego Keprukan)", 
      harga: 500000, 
      img: sundaImg 
    },
    { 
      id: 2, 
      nama: "King Sawit (Software Tanam)", 
      harga: 15000000, 
      img: sawitImg 
    },
    { 
      id: 3, 
      nama: "Supporter Badut Ipul (Sad AI)", 
      harga: 25000, 
      img: ipulImg 
    },
    { 
      id: 4, 
      nama: "Gerombolan Karbit (Virus)", 
      harga: 999999, 
      img: karbitImg 
    },
    { 
      id: 5, 
      nama: "Sistem Pengingat Jum'atan", 
      harga: 750000, 
      img: jumatanImg 
    },
    {
      id: 6,
      nama: "Supporter KING (AI Semangat)",
      harga: 50000,
      img: kingImg
    },
    {
      id: 7,
      nama: "Software Penjebol Keamanan",
      harga: 88000000,
      img: faizImg // Fotonya Faiz
    },
    {
      id: 8,
      nama: "BlackLiL (Pencuri Data)",
      harga: 45000000,
      img: bahlilImg
    },
    {
      id: 9,
      nama: "Mata Doksli (Spy Tool)",
      harga: 12000000,
      img: doksliImg
    },
    {
      id: 10,
      nama: "Coklat Gembreng (AI Game)",
      harga: 5000, 
      img: coklatImg
    },
  ]

  // --- LOGIKA PROGRAM ---
  const tambahKeranjang = (produkYangDibeli) => {
    setKeranjang([...keranjang, produkYangDibeli])
  }

  const totalHarga = keranjang.reduce((total, item) => total + item.harga, 0);

  const formatRupiah = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(angka);
  }

  const handleCheckout = () => {
    if(keranjang.length > 0) {
      alert(`Transaksi Berhasil Bos ${user}! \nTotal: ${formatRupiah(totalHarga)} \nSiap-siap, paket sedang dikirim via jalur ghoib! 📦`)
      setKeranjang([]) 
    } else {
      alert("Keranjang kosong! Minimal beli Coklat Gembreng lah!")
    }
  }

  const handleLogout = () => {
    if (confirm("Yakin mau logout? Awas nanti dicariin Doksli.")) {
      setUser(null);
      setKeranjang([]);
    }
  }

  if (!user) {
    return <Login onLogin={(nama) => setUser(nama)} />
  }

  return (
    <div className="container">
      <header className="shop-header">
        <div className="brand" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src={logoP} alt="Logo P" style={{ height: '50px' }} />
          <h1>BAKOL OBROK</h1>
        </div>
        
        <div className="cart-info" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.8em', color: '#aaa' }}>Total Tagihan:</div>
            <div style={{ fontSize: '1.2em', fontWeight: 'bold', color: 'cyan' }}>
              {formatRupiah(totalHarga)}
            </div>
            <div style={{ fontSize: '0.7em', color: '#888' }}>({keranjang.length} Item)</div>
          </div>
          <button onClick={handleCheckout} className="btn-checkout">BAYAR 💰</button>
          <button onClick={handleLogout} className="btn-logout">EXIT</button>
        </div>
      </header>

      <div className="product-grid">
        {products.map((item) => (
          <ProductCard 
            key={item.id}
            nama={item.nama} 
            harga={item.harga} 
            gambar={item.img}
            onBeli={() => tambahKeranjang(item)}
          />
        ))}
      </div>
      
      <footer style={{marginTop: '50px', opacity: 0.5}}>
        © 2026 Bakol Obrok - Sedia Software Penjebol & Coklat Gembreng
      </footer>
    </div>
  )
}

export default App