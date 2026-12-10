import { useState } from 'react'
import { WEB_TYPE_CARDS, type WebArchitecture } from '../data/landingData'

/** Web solutions showcase with interactive static vs. dynamic filter pills. */
export function WebTypesSection() {
  const [filter, setFilter] = useState<WebArchitecture>('all')

  const toggleFilter = (target: 'static' | 'dynamic') => {
    setFilter((prev) => (prev === target ? 'all' : target))
  }

  return (
    <section id="paginas-web" className="web-types">
      <div className="section-container web-types__inner">
        <div className="section-header">
          <p className="section-eyebrow">PÁGINAS WEB</p>
          <h2 className="section-title">Un sitio para cada necesidad</h2>
          <p className="section-subtitle section-subtitle--wide">
            Elegimos la tecnología ideal según tu proyecto, ya sea un sitio estático o
            una plataforma dinámica con panel de administración.
          </p>
        </div>

        <div className="web-types__pills" role="group" aria-label="Tipo de arquitectura web">
          <button
            type="button"
            className={`architecture-pill ${
              filter === 'static' ? 'architecture-pill--active' : ''
            }`}
            aria-pressed={filter === 'static'}
            onClick={() => toggleFilter('static')}
          >
            <span className="architecture-pill__label">Sitios estáticos</span>
            <span className="architecture-pill__detail">
              Rápidos, seguros y económicos
            </span>
          </button>

          <button
            type="button"
            className={`architecture-pill ${
              filter === 'dynamic' ? 'architecture-pill--active' : ''
            }`}
            aria-pressed={filter === 'dynamic'}
            onClick={() => toggleFilter('dynamic')}
          >
            <span className="architecture-pill__label">Sitios dinámicos</span>
            <span className="architecture-pill__detail">
              Con base de datos y panel de control
            </span>
          </button>
        </div>

        <div className="web-types__grid">
          {WEB_TYPE_CARDS.map((card) => {
            const matches =
              filter === 'all' || card.architecture.includes(filter)
            return (
              <article
                key={card.id}
                className={`web-type-card ${
                  matches ? '' : 'web-type-card--dimmed'
                }`}
              >
                <div className="web-type-card__preview">
                  <div className="web-type-card__icon-box">
                    <img src={card.icon} alt="" width={30} height={30} />
                  </div>
                </div>
                <div className="web-type-card__body">
                  <h3 className="web-type-card__title">{card.title}</h3>
                  <p className="web-type-card__desc">{card.description}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
