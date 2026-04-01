// src/components/ProductCard.jsx
function ProductCard({ nama, harga, gambar, onBeli }) {
  return (
    <div className="product-card">
      <div className="img-box">
        {/* Kita pakai gambar dari internet biar keren */}
        <img src={gambar} alt={nama} />
      </div>
      <div className="content">
        <h3>{nama}</h3>
        <p className="price">Rp {harga.toLocaleString('id-ID')}</p>
        <button onClick={onBeli}>Masukin Keranjang 🛒</button>
      </div>
    </div>
  )
}

export default ProductCard