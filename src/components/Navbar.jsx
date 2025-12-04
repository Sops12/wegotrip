import React, { useState } from 'react'

export default function Navbar(){
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')

  const links = [
    { id: 'Home', href: '#home' },
    { id: 'Destinations', href: '#destinations-trip' },
    { id: 'About', href: '#about' },
    { id: 'Contact', href: '#contact' }
  ]

  return (
    <header className="site-header">
      <div className="nav-inner">
        <div className="logo" aria-hidden>We Go Trip</div>

        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main navigation">
          {links.map(link => (
            <a
              key={link.id}
              href={link.href}
              className={`nav-link ${active === link.id ? 'active' : ''}`}
              onClick={(e) => {
                setActive(link.id)
                setOpen(false)
                // smooth scroll akan terjadi otomatis karena href
              }}
            >
              {link.id}
            </a>
          ))}
        </nav>

        <button
          className={`hamburger ${open ? 'is-open' : ''}`}
          aria-label="Toggle menu"
          onClick={() => setOpen(o => !o)}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>
      </div>
    </header>
  )
}
