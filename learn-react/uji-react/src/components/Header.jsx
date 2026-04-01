// src/components/Header.jsx
import reactLogo from '../assets/react.svg'
// Pastikan path gambarmu benar, sesuaikan jika perlu
import logoSaya from '../assets/logo_p-removebg-preview.png' 

function Header() {
  return (
    <header>
      <div>
        <a href="#" target="_blank">
          <img src={logoSaya} className="logo" alt="Logo Fariel" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Aplikasi Pemburu Fineshyt All variant</h1>
    </header>
  )
}

export default Header