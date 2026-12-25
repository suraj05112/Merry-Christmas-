
import React, { useState } from 'react'
import {
  FaSnowflake,
  FaBars,
  FaTimes,
  FaGift
} from 'react-icons/fa'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Wonderland', href: '#wonderland' },
    { name: 'Traditions', href: '#traditions' },
    { name: 'Delights', href: '#delights' },
    { name: 'Explore World', href: '#around-world' },
    { name: 'Wishes', href: '#wishes' }
  ]

  return (
    <nav className="navbar">

      {/* Logo */}
      <a href="#home" className="navbar-logo">
        <FaSnowflake className="logo-icon" />
        <span>
          Aurora <strong>Christmas</strong>
        </span>
      </a>

      {/* Navigation Links */}
      <div className={`navbar-links ${menuOpen ? 'show-menu' : ''}`}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* Gift Button */}
      <a
        href="#gifts"
        className="navbar-gift"
        onClick={() => setMenuOpen(false)}
      >
        <FaGift />
        <span>Gifts</span>
      </a>

      {/* Mobile Menu */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

    </nav>
  )
}

export default Navbar
