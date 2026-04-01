import { useState, useEffect } from 'react'
import axios from 'axios'
import ProductCard from './ProductCard' // Import card yang udah kamu bikin

function Main() {
  const [products, setProducts] = useState([])

  // useEffect ini otomatis jalan pas halaman pertama kali dibuka
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Narik data dari backend kamu
        const response = await axios.get("http://localhost:3000/products")
        setProducts(response.data) // Simpan data dari database ke state 'products'
      } catch (error) {
        console.error("Waduh, gagal narik data dari backend:", error)
      }
    }

    fetchProducts()
  }, [])

  return (
    <main style={{ padding: '20px', fontFamily: 'sans-serif', color: 'white' }}>
      
      {/* Header keren kamu tetep dipertahankan */}
      <div className="card" style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h2>Fariel Hana Ganteng Dikit</h2>
        <h3>Kelas: XI RPLB</h3>
        <p style={{ marginTop: '10px', fontStyle: 'italic', opacity: 0.7 }}>
          "Siap mencari fineshyt dimanapun letaknya, apapun bentuknya!."
        </p>
      </div>

      {/* Bagian nampilin 10 Produk Elektronik */}
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Katalog Produk 🔥</h2>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
        {products.length === 0 ? (
          <p>Lagi loading data dari database bos...</p>
        ) : (
          products.map((item) => (
            <ProductCard 
              key={item.id}
              nama={item.name}
              harga={item.price}
              // Karena di database kita belum ada URL gambar, ini dikasih gambar random (dummy)
              gambar={`https://picsum.photos/seed/${item.id}/300/200`} 
              onBeli={() => alert(`Masukin ${item.name} ke keranjang? Siap bos!`)}
            />
          ))
        )}
      </div>

    </main>
  )
}

export default Main