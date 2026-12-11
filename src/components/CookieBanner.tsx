import { useEffect, useState } from 'react'
import type { LegalDocId } from '../data/legalData'
import type { CookiePreferences } from '../utils/cookieConsent'

interface CookieBannerProps {
  visible: boolean
  settingsOpen: boolean
  currentPreferences: CookiePreferences | null
  onAcceptAll: () => void
  onRejectOptional: () => void
  onSaveCustom: (preferences: boolean, analytics: boolean) => void
  onOpenSettings: () => void
  onCloseSettings: () => void
  onOpenLegal: (docId: LegalDocId) => void
}

/** Persistent cookie notice banner and granular cookie-preferences modal. */
export function CookieBanner({
  visible,
  settingsOpen,
  currentPreferences,
  onAcceptAll,
  onRejectOptional,
  onSaveCustom,
  onOpenSettings,
  onCloseSettings,
  onOpenLegal,
}: CookieBannerProps) {
  const [preferencesEnabled, setPreferencesEnabled] = useState(
    currentPreferences?.preferences ?? true,
  )
  const [analyticsEnabled, setAnalyticsEnabled] = useState(
    currentPreferences?.analytics ?? false,
  )

  useEffect(() => {
    if (!settingsOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseSettings()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [settingsOpen, onCloseSettings])

  return (
    <>
      {visible && !settingsOpen && (
        <aside
          className="cookie-banner"
          role="region"
          aria-label="Aviso sobre uso de cookies"
        >
          <div className="section-container cookie-banner__inner">
            <div className="cookie-banner__copy">
              <p className="cookie-banner__title">
                Uso de cookies y privacidad en FUCOP
              </p>
              <p className="cookie-banner__desc">
                Utilizamos cookies estrictamente necesarias para el funcionamiento
                del sitio y, con tu permiso, cookies de preferencias y analítica.
                Consulta nuestra{' '}
                <a
                  href="#cookies"
                  className="cookie-banner__link"
                  onClick={(e) => {
                    e.preventDefault()
                    onOpenLegal('cookies')
                  }}
                >
                  Política de cookies
                </a>{' '}
                y los{' '}
                <a
                  href="#terminos"
                  className="cookie-banner__link"
                  onClick={(e) => {
                    e.preventDefault()
                    onOpenLegal('terminos')
                  }}
                >
                  Términos y condiciones
                </a>
                .
              </p>
            </div>

            <div className="cookie-banner__actions">
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={onRejectOptional}
              >
                Solo esenciales
              </button>
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={onOpenSettings}
              >
                Configurar
              </button>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={onAcceptAll}
              >
                Aceptar todas
              </button>
            </div>
          </div>
        </aside>
      )}

      {settingsOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
          onClick={onCloseSettings}
        >
          <div
            className="modal-card modal-card--wide"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-card__header">
              <div>
                <h2 id="cookie-modal-title" className="modal-card__title">
                  Preferencias de cookies
                </h2>
                <p className="modal-card__subtitle">
                  Elige qué categorías de cookies y almacenamiento local deseas
                  habilitar en este navegador.
                </p>
              </div>
              <button
                type="button"
                className="modal-card__close"
                aria-label="Cerrar configuración de cookies"
                onClick={onCloseSettings}
              >
                ✕
              </button>
            </div>

            <div className="cookie-settings-list">
              <div className="cookie-setting-row">
                <div className="cookie-setting-row__info">
                  <div className="cookie-setting-row__head">
                    <span className="cookie-setting-row__name">
                      Estrictamente necesarias
                    </span>
                    <span className="status-pill status-pill--done">
                      Siempre activas
                    </span>
                  </div>
                  <p className="cookie-setting-row__desc">
                    Incluyen <code>fucop_cookie_consent</code> y{' '}
                    <code>fucop_session_state</code> para recordar tu decisión y
                    mantener el funcionamiento básico de formularios y modales.
                  </p>
                </div>
              </div>

              <label className="cookie-setting-row cookie-setting-row--interactive">
                <div className="cookie-setting-row__info">
                  <span className="cookie-setting-row__name">
                    Preferencias de interfaz
                  </span>
                  <p className="cookie-setting-row__desc">
                    Usa <code>fucop_ui_preferences</code> para recordar el
                    periodo elegido en el panel de métricas y filtros de sitios
                    web.
                  </p>
                </div>
                <input
                  type="checkbox"
                  className="cookie-toggle"
                  checked={preferencesEnabled}
                  onChange={(e) => setPreferencesEnabled(e.target.checked)}
                />
              </label>

              <label className="cookie-setting-row cookie-setting-row--interactive">
                <div className="cookie-setting-row__info">
                  <span className="cookie-setting-row__name">
                    Analítica y rendimiento
                  </span>
                  <p className="cookie-setting-row__desc">
                    Habilita <code>_fucop_analytics</code> para medir visitas
                    agregadas y mejorar la experiencia sin fines publicitarios.
                  </p>
                </div>
                <input
                  type="checkbox"
                  className="cookie-toggle"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                />
              </label>
            </div>

            <div className="cookie-modal-footer">
              <a
                href="#cookies"
                className="cookie-modal-footer__link"
                onClick={(e) => {
                  e.preventDefault()
                  onCloseSettings()
                  onOpenLegal('cookies')
                }}
              >
                Ver tabla completa de cookies →
              </a>

              <div className="cookie-modal-footer__actions">
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={onRejectOptional}
                >
                  Solo esenciales
                </button>
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={() =>
                    onSaveCustom(preferencesEnabled, analyticsEnabled)
                  }
                >
                  Guardar preferencias
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
