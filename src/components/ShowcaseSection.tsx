import iconCheck from '../assets/figma/icon-check.svg'
import circleInProgress from '../assets/figma/circle-in-progress.svg'
import { AUTOMATION_BULLETS, WORKFLOW_ROWS } from '../data/landingData'

interface ShowcaseSectionProps {
  onOpenQuote: (defaultService?: string) => void
}

/** Process automation highlight pairing a workflow card with key benefits. */
export function ShowcaseSection({ onOpenQuote }: ShowcaseSectionProps) {
  return (
    <section id="automatizacion" className="showcase">
      <div className="section-container showcase__inner">
        <div className="showcase__visual">
          <div className="workflow-card">
            <p className="workflow-card__title">Automatización de procesos</p>

            {WORKFLOW_ROWS.map((row) => (
              <div key={row.label} className="workflow-card__row">
                <div className="workflow-card__row-left">
                  {row.completed ? (
                    <div className="workflow-card__circle">
                      <img src={iconCheck} alt="" width={14} height={14} />
                    </div>
                  ) : (
                    <img src={circleInProgress} alt="" width={28} height={28} />
                  )}
                  <span className="workflow-card__row-label">{row.label}</span>
                </div>
                <span
                  className={`status-pill ${
                    row.completed ? 'status-pill--done' : 'status-pill--progress'
                  }`}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="showcase__copy">
          <p className="section-eyebrow">AUTOMATIZACIÓN</p>
          <h2 className="showcase__title">
            Automatiza el trabajo, enfócate en lo que importa
          </h2>
          <p className="showcase__desc">
            Creamos software a la medida que se encarga de las tareas repetitivas
            para que tu equipo se enfoque en lo importante.
          </p>

          <ul className="showcase__bullets">
            {AUTOMATION_BULLETS.map((bullet) => (
              <li key={bullet} className="showcase__bullet">
                <span className="showcase__bullet-icon" aria-hidden="true">
                  <img src={iconCheck} alt="" width={14} height={14} />
                </span>
                <span className="showcase__bullet-text">{bullet}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="btn btn--primary btn--lg"
            onClick={() => onOpenQuote('Software de automatización')}
          >
            Conocer más
          </button>
        </div>
      </div>
    </section>
  )
}
