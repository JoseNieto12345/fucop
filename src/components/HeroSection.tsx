import { useState } from 'react'
import badgeDot from '../assets/figma/badge-dot.svg'
import windowDot1 from '../assets/figma/window-dot-1.svg'
import windowDot2 from '../assets/figma/window-dot-2.svg'
import windowDot3 from '../assets/figma/window-dot-3.svg'
import { DASHBOARD_DATA } from '../data/landingData'
import { loadUiPreference, saveUiPreference } from '../utils/cookieConsent'

interface HeroSectionProps {
  onOpenQuote: (defaultService?: string) => void
}

/** Hero banner with primary value proposition and interactive automation dashboard preview. */
export function HeroSection({ onOpenQuote }: HeroSectionProps) {
  const [range, setRange] = useState<'30d' | '90d'>(() =>
    loadUiPreference('dashboard_range') === '90d' ? '90d' : '30d',
  )
  const dashboard = DASHBOARD_DATA[range]

  const toggleRange = () => {
    setRange((prev) => {
      const next = prev === '30d' ? '90d' : '30d'
      saveUiPreference('dashboard_range', next)
      return next
    })
  }

  return (
    <section id="top" className="hero">
      <div className="section-container hero__inner">
        <div className="hero__copy">
          <div className="hero__badge">
            <img src={badgeDot} alt="" width={8} height={8} />
            <span className="hero__badge-text">
              Software a la medida para tu negocio
            </span>
          </div>

          <h1 className="hero__title">
            Software y sitios web que simplifican tu trabajo
          </h1>

          <p className="hero__subtitle">
            Creamos software que automatiza tareas tediosas, aplicaciones móviles y
            páginas web a tu medida: landing pages, tiendas online, blogs y
            portafolios.
          </p>

          <div className="hero__buttons">
            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={() => onOpenQuote()}
            >
              Solicitar cotización
            </button>
            <a href="#servicios" className="btn btn--secondary btn--lg">
              Ver servicios
            </a>
          </div>

          <p className="hero__footnote">
            Del diseño al lanzamiento, proyectos 100% a la medida
          </p>
        </div>

        <div
          className="dashboard-mockup"
          aria-label="Vista previa de panel de tareas automatizadas"
        >
          <div className="dashboard-mockup__bar" aria-hidden="true">
            <img src={windowDot1} alt="" width={10} height={10} />
            <img src={windowDot2} alt="" width={10} height={10} />
            <img src={windowDot3} alt="" width={10} height={10} />
          </div>

          <div className="dashboard-mockup__body">
            <div className="dashboard-mockup__header">
              <p className="dashboard-mockup__title">Tareas automatizadas</p>
              <button
                type="button"
                className="dashboard-mockup__chip"
                onClick={toggleRange}
                title="Cambiar periodo de visualización"
              >
                {dashboard.chipLabel}
              </button>
            </div>

            <div className="dashboard-mockup__stats">
              {dashboard.stats.map((stat) => (
                <div key={stat.label} className="dashboard-stat-card">
                  <span className="dashboard-stat-card__label">{stat.label}</span>
                  <span className="dashboard-stat-card__value">{stat.value}</span>
                  <span className="dashboard-stat-card__delta">{stat.delta}</span>
                </div>
              ))}
            </div>

            <div className="dashboard-mockup__chart" aria-hidden="true">
              {dashboard.bars.map((bar, index) => (
                <div
                  key={index}
                  className="dashboard-mockup__bar-item"
                  style={{ height: `${bar.height}px`, backgroundColor: bar.color }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
