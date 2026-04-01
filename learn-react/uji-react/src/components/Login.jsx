import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

// 👇 PERHATIKAN: Titiknya ada dua (..) karena file ini ada di dalam folder components/pages
import logoP from '../assets/logo_p-removebg-preview.png' 

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('') // Tambahan: state buat nyimpen password
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!username || !password) {
      alert("Isi username dan password dulu bos!")
      return
    }

    try {
      // Nembak API Login ke backend
      const response = await axios.post("http://localhost:3000/login", {
        username: username,
        password: password
      })
      
      // Simpan token dari backend ke dalam browser (localStorage)
      localStorage.setItem("token", response.data.accessToken)
      alert("System Accces Granted! Welcome, " + username + " 🚀")
      
      // Pindah otomatis ke halaman dashboard
      navigate('/dashboard')
      
    } catch (error) {
      console.error(error)
      alert("Akses Ditolak! Cek lagi username/password atau pastikan backend nyala.")
    }
  }

  // Style CSS langsung di sini biar gampang
  const containerStyle = {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)', 
    color: 'white',
    fontFamily: 'sans-serif'
  }

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.1)', 
    padding: '40px',
    borderRadius: '15px',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    textAlign: 'center',
    width: '100%',
    maxWidth: '400px'
  }

  const inputStyle = {
    width: '100%',
    padding: '12px',
    marginBottom: '15px',
    borderRadius: '8px',
    border: 'none',
    background: 'rgba(0, 0, 0, 0.3)',
    color: 'white',
    outline: 'none',
    boxSizing: 'border-box' // Tambahan biar padding gak bikin input kelebaran
  }

  const btnStyle = {
    width: '100%',
    padding: '12px',
    borderRadius: '25px',
    border: 'none',
    background: 'linear-gradient(45deg, #00c6ff, #0072ff)',
    color: 'white',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '10px',
    boxShadow: '0 0 15px rgba(0, 114, 255, 0.5)'
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        
        {/* 👇 BAGIAN LOGO BARU */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
          <img src={logoP} alt="Logo P" style={{ height: '60px' }} />
          <h1 style={{ margin: 0, fontSize: '28px', fontWeight: '800' }}>BAKOL OBROK</h1>
        </div>

        <p style={{ marginBottom: '30px', opacity: 0.8 }}>Masuk ke portal elektronik masa depan</p>

        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Username Hacker..." 
            style={inputStyle}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input 
            type="password" 
            placeholder="Password (wajib isi!)" 
            style={inputStyle}
            value={password}
            onChange={(e) => setPassword(e.target.value)} // Tambahan handle password
          />
          <button type="submit" style={btnStyle}>
            LOGIN SYSTEM 🚀
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login