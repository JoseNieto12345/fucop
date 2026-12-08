import { SERVICE_CARDS } from '../data/landingData'

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string, href: string) => void
}

/** Core services grid covering automation, mobile apps, and web development. */
export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="servicios" className="features">
      <div className="section-container features__inner">
        <div className="section-header">
          <p className="section-eyebrow">SERVICIOS</p>
          <h2 className="section-title">
            Todo lo que tu negocio necesita para crecer en digital
          </h2>
          <p className="section-subtitle">
            Desde software a la medida hasta apps móviles y sitios web, construimos
            soluciones que ahorran tiempo y generan resultados.
          </p>
        </div>

        <div className="features__grid">
          {SERVICE_CARDS.map((card) => (
            <article key={card.id} className="feature-card">
              <div className="feature-card__icon-box">
                <img src={card.icon} alt="" width={26} height={26} />
              </div>
              <h3 className="feature-card__title">{card.title}</h3>
              <p className="feature-card__desc">{card.description}</p>
              <button
                type="button"
                className="feature-card__link"
                onClick={() => onSelectService(card.title, card.href)}
              >
                Saber más →
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
