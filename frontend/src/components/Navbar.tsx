
import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        StitchVision<span>AI</span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
        <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
        <NavLink to="/collections" onClick={() => setMenuOpen(false)}>Collections</NavLink>
        <NavLink to="/virtual-try-on" onClick={() => setMenuOpen(false)}>Virtual Try-On</NavLink>
        <NavLink to="/tailors" onClick={() => setMenuOpen(false)}>Find Tailors</NavLink>
        <NavLink to="/profile" onClick={() => setMenuOpen(false)}>
           My Profile
        </NavLink>
      </div>

      <div className={`nav-buttons ${menuOpen ? 'nav-buttons-open' : ''}`}>
        <Link to="/login" className="login-btn">Login</Link>
        <Link to="/register" className="signup-btn">Sign Up</Link>
      </div>
    </nav>
  )
}

export default Navbar
