import { useState } from 'react'
import fucopMark from '../assets/figma/fucop-mark.svg'
import { NAV_LINKS } from '../data/landingData'

interface NavbarProps {
  onOpenQuote: (defaultService?: string) => void
  onOpenLogin: () => void
  onNavigateSection: (href: string) => void
}

/** Top navigation bar with brand identity, section anchors, and primary actions. */
export function Navbar({
  onOpenQuote,
  onOpenLogin,
  onNavigateSection,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault()
    setMenuOpen(false)
    onNavigateSection(href)
  }

  return (
    <header className="navbar">
      <div className="section-container navbar__inner">
        <a
          href="#top"
          className="brand-logo"
          aria-label="FUCOP inicio"
          onClick={(e) => handleLinkClick(e, '#top')}
        >
          <img
            src={fucopMark}
            alt=""
            width={40}
            height={40}
            className="brand-logo__mark"
          />
          <span className="brand-logo__text">FUCOP</span>
        </a>

        <nav className="navbar__links" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="navbar__link"
              onClick={(e) => handleLinkClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <button type="button" className="navbar__login" onClick={onOpenLogin}>
            Iniciar sesión
          </button>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => onOpenQuote()}
          >
            Solicitar cotización
          </button>
        </div>

        <button
          type="button"
          className="navbar__menu-toggle"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className="navbar__mobile-drawer">
          <nav className="navbar__mobile-links" aria-label="Menú móvil">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="navbar__link"
                onClick={(e) => handleLinkClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="navbar__mobile-actions">
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => {
                setMenuOpen(false)
                onOpenLogin()
              }}
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => {
                setMenuOpen(false)
                onOpenQuote()
              }}
            >
              Solicitar cotización
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
