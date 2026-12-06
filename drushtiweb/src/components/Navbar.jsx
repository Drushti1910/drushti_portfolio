import { useState } from 'react'
import { ArrowDownToLine, Menu, X } from 'lucide-react'

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Contact', 'contact'],
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="nav-shell container-wide" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Drushti, home">
          <span className="brand-mark">D<span>.</span></span>
          <span>drushti<span className="brand-dot">.</span></span>
        </a>
        <button
          className="mobile-menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div
          className={`nav-content${menuOpen ? ' nav-content-open' : ''}`}
          id="primary-navigation"
        >
          <div className="nav-links">
            {links.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </div>
          <a className="nav-resume" href="/drushti-madne-resume.txt" download>
            Resume <ArrowDownToLine size={14} strokeWidth={1.8} />
          </a>
        </div>
      </nav>
    </header>
  )
}
