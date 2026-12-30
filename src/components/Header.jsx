import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="wrap">
        <Link to="/" className="home-link" aria-label="AtoZlearnings Institute home"><Logo /></Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'open' : ''} aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/fees">Fees</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact" className="btn small">Ask about admission</NavLink>
        </nav>
      </div>
    </header>
  )
}
