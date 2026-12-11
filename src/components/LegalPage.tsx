import {
  COOKIE_INVENTORY,
  LEGAL_DOCUMENTS,
  LEGAL_NAV_ITEMS,
  type LegalDocId,
} from '../data/legalData'
import type { CookiePreferences } from '../utils/cookieConsent'

interface LegalPageProps {
  docId: LegalDocId
  cookiePreferences: CookiePreferences | null
  onSelectDoc: (docId: LegalDocId) => void
  onBackHome: () => void
  onOpenCookieSettings: () => void
  onOpenQuote: (defaultService?: string) => void
}

/** Dedicated view for FUCOP legal documents, including Terms & Conditions and the Cookie inventory. */
export function LegalPage({
  docId,
  cookiePreferences,
  onSelectDoc,
  onBackHome,
  onOpenCookieSettings,
  onOpenQuote,
}: LegalPageProps) {
  const document = LEGAL_DOCUMENTS[docId]

  return (
    <main className="legal-page">
      <section className="legal-hero">
        <div className="section-container legal-hero__inner">
          <button
            type="button"
            className="legal-back-btn"
            onClick={onBackHome}
          >
            ← Volver al inicio
          </button>

          <p className="section-eyebrow">{document.eyebrow}</p>
          <h1 className="legal-hero__title">{document.title}</h1>
          <p className="legal-hero__subtitle">{document.subtitle}</p>
          <p className="legal-hero__meta">{document.updatedAt}</p>
        </div>
      </section>

      <section className="legal-content">
        <div className="section-container legal-content__inner">
          <aside className="legal-sidebar" aria-label="Documentos legales">
            <p className="legal-sidebar__heading">Documentación legal</p>
            <nav className="legal-sidebar__nav">
              {LEGAL_NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.hash}
                  className={`legal-sidebar__link ${
                    item.id === docId ? 'legal-sidebar__link--active' : ''
                  }`}
                  onClick={(e) => {
                    e.preventDefault()
                    onSelectDoc(item.id)
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="legal-sidebar__card">
              <p className="legal-sidebar__card-title">
                Preferencias de cookies
              </p>
              <p className="legal-sidebar__card-desc">
                {cookiePreferences
                  ? `Estado actual: Esenciales activas${
                      cookiePreferences.preferences ? ', Preferencias activas' : ''
                    }${cookiePreferences.analytics ? ', Analítica activa' : ''}.`
                  : 'Aún no has guardado una preferencia personalizada.'}
              </p>
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={onOpenCookieSettings}
              >
                Configurar cookies
              </button>
            </div>
          </aside>

          <article className="legal-article">
            {document.sections.map((section) => (
              <section key={section.heading} className="legal-article__section">
                <h2 className="legal-article__heading">{section.heading}</h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="legal-article__paragraph">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="legal-article__list">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="legal-article__list-item">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {docId === 'cookies' && (
              <section className="legal-article__section">
                <h2 className="legal-article__heading">
                  5. Detalle de cookies y almacenamiento que utiliza este sitio
                </h2>
                <p className="legal-article__paragraph">
                  A continuación se detallan todas las cookies y claves de
                  almacenamiento definidas por FUCOP en tu navegador, junto con su
                  finalidad y vigencia:
                </p>

                <div className="cookie-table-wrap">
                  <table className="cookie-table">
                    <thead>
                      <tr>
                        <th>Nombre</th>
                        <th>Mecanismo</th>
                        <th>Categoría</th>
                        <th>Finalidad</th>
                        <th>Duración</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COOKIE_INVENTORY.map((cookie) => (
                        <tr key={cookie.name}>
                          <td>
                            <code className="cookie-table__code">
                              {cookie.name}
                            </code>
                          </td>
                          <td>{cookie.storage}</td>
                          <td>
                            <span
                              className={`status-pill ${
                                cookie.category === 'Estrictamente necesaria'
                                  ? 'status-pill--done'
                                  : 'status-pill--progress'
                              }`}
                            >
                              {cookie.category}
                            </span>
                          </td>
                          <td>{cookie.purpose}</td>
                          <td>{cookie.duration}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="legal-cookie-cta">
                  <div>
                    <p className="legal-cookie-cta__title">
                      ¿Quieres ajustar tus preferencias ahora?
                    </p>
                    <p className="legal-cookie-cta__desc">
                      Puedes activar o desactivar las cookies de preferencias y
                      analítica en cualquier momento.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={onOpenCookieSettings}
                  >
                    Configurar preferencias de cookies
                  </button>
                </div>
              </section>
            )}

            <div className="legal-article__footer-cta">
              <p className="legal-article__paragraph">
                ¿Tienes preguntas sobre nuestras condiciones o necesitas una
                cotización formal para tu empresa?
              </p>
              <div className="legal-article__footer-actions">
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={() => onOpenQuote()}
                >
                  Solicitar cotización
                </button>
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={onBackHome}
                >
                  Volver a la página principal
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  )
}
