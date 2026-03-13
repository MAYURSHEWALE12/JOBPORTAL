import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

function NavBar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <a href="#/">JobHub</a>
        </div>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <a href="#/" className="nav-link">Home</a>
          <a href="#/jobs" className="nav-link">Jobs</a>
          <a href="#/browse" className="nav-link">Browse</a>
          <a href="#/contact" className="nav-link">Contact</a>
          <button className="nav-btn">Sign Up</button>
        </div>

        <div className="hamburger" onClick={toggleMenu}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </div>
      </div>
    </nav>
  )
}

export default NavBar
