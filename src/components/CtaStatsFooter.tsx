import fucopMarkFooter from '../assets/figma/fucop-mark-footer.svg'
import { FOOTER_COLUMNS, STATS_ITEMS } from '../data/landingData'
import { parseLegalHash, type LegalDocId } from '../data/legalData'

interface CtaStatsSectionProps {
  onOpenQuote: (defaultService?: string) => void
}

interface FooterProps {
  onOpenQuote: (defaultService?: string) => void
  onOpenLegal: (docId: LegalDocId) => void
  onOpenCookieSettings: () => void
  onNavigateSection: (href: string) => void
}

/** Call-to-action banner and dark corporate metrics band. */
export function CtaStatsSection({ onOpenQuote }: CtaStatsSectionProps) {
  return (
    <>
      <section id="contacto" className="cta-section">
        <div className="section-container cta-section__inner">
          <div className="cta-banner">
            <h2 className="cta-banner__title">
              ¿Listo para llevar tu negocio al siguiente nivel?
            </h2>
            <p className="cta-banner__subtitle">
              Cuéntanos tu idea y la convertimos en software, app o sitio web.
              Cotización sin compromiso.
            </p>
            <div className="cta-banner__buttons">
              <button
                type="button"
                className="btn btn--white btn--lg"
                onClick={() => onOpenQuote()}
              >
                Solicitar cotización
              </button>
              <button
                type="button"
                className="btn btn--outline-white btn--lg"
                onClick={() => onOpenQuote()}
              >
                Escríbenos
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section" aria-label="Indicadores clave de FUCOP">
        <div className="section-container stats-section__inner">
          {STATS_ITEMS.map((stat) => (
            <div key={stat.label} className="stat-item">
              <span className="stat-item__value">{stat.value}</span>
              <span className="stat-item__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

/** Corporate footer with brand summary, navigation columns, and legal/cookie links. */
export function Footer({
  onOpenQuote,
  onOpenLegal,
  onOpenCookieSettings,
  onNavigateSection,
}: FooterProps) {
  const handleFooterLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault()
    if (href === '#contacto') {
      onOpenQuote()
      return
    }
    const legalDoc = parseLegalHash(href)
    if (legalDoc) {
      onOpenLegal(legalDoc)
      return
    }
    onNavigateSection(href)
  }

  return (
    <footer id="legal" className="footer">
      <div className="section-container footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <a
              href="#top"
              className="brand-logo"
              aria-label="FUCOP inicio"
              onClick={(e) => handleFooterLink(e, '#top')}
            >
              <img
                src={fucopMarkFooter}
                alt=""
                width={40}
                height={40}
                className="brand-logo__mark"
              />
              <span className="brand-logo__text brand-logo__text--inverse">
                FUCOP
              </span>
            </a>
            <p className="footer__brand-desc">
              Software a la medida, aplicaciones móviles y páginas web para agilizar
              tu negocio.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="footer__column">
              <h3 className="footer__column-heading">{col.heading}</h3>
              {col.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="footer__column-link"
                  onClick={(e) => handleFooterLink(e, link.href)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="footer__divider" />

        <div className="footer__bottom">
          <p>© 2026 FUCOP. Todos los derechos reservados.</p>
          <div className="footer__bottom-links">
            <a
              href="#privacidad"
              className="footer__bottom-link"
              onClick={(e) => handleFooterLink(e, '#privacidad')}
            >
              Privacidad
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="#terminos"
              className="footer__bottom-link"
              onClick={(e) => handleFooterLink(e, '#terminos')}
            >
              Términos
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="#cookies"
              className="footer__bottom-link"
              onClick={(e) => handleFooterLink(e, '#cookies')}
            >
              Cookies
            </a>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              className="footer__bottom-btn"
              onClick={onOpenCookieSettings}
            >
              Configurar cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
