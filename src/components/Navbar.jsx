import { useState, useEffect } from 'react'
import { Menu, X, Glasses } from 'lucide-react'
import { waOpen, WA_TEXTS } from '../utils/whatsapp'
import './Navbar.css'

const links = [
  { id: 'home', label: 'Início' },
  { id: 'services', label: 'Serviços' },
  { id: 'catalog', label: 'Catálogo' },
  { id: 'face-analyzer', label: '✨ Análise de Rosto' },
  { id: 'about', label: 'Sobre' },
  { id: 'contact', label: 'Contato' },
]

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <button className="nav-logo" onClick={() => scrollTo('home')}>
          <div className="logo-icon">
            <Glasses size={22} />
          </div>
          <span className="logo-text">
            Mr. <strong>Ted</strong>
          </span>
        </button>

        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.id}>
              <button
                className={`nav-link ${activeSection === l.id ? 'active' : ''}`}
                onClick={() => scrollTo(l.id)}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <button className="btn-primary nav-cta" onClick={() => waOpen(WA_TEXTS.agendarVisita())}>
          Agendar Visita
        </button>

        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          {links.map((l) => (
            <button
              key={l.id}
              className={`mobile-link ${activeSection === l.id ? 'active' : ''}`}
              onClick={() => scrollTo(l.id)}
            >
              {l.label}
            </button>
          ))}
          <button className="btn-primary" onClick={() => waOpen(WA_TEXTS.agendarVisita())}>
            Agendar Visita
          </button>
        </div>
      )}
    </nav>
  )
}
