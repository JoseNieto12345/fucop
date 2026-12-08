import { useEffect, useState, type FormEvent } from 'react'
import type { LegalDocId } from '../data/legalData'

export type ModalKind = 'quote' | 'login' | null

interface ModalProps {
  kind: ModalKind
  defaultService: string
  onClose: () => void
  onOpenLegal: (docId: LegalDocId) => void
}

/** Accessible dialog for requesting a project quote or signing into the client portal. */
export function Modal({
  kind,
  defaultService,
  onClose,
  onOpenLegal,
}: ModalProps) {
  const [submitted, setSubmitted] = useState(false)
  const [service, setService] = useState(defaultService)

  useEffect(() => {
    if (!kind) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [kind, onClose])

  if (!kind) return null

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-card__header">
          <div>
            <h2 id="modal-title" className="modal-card__title">
              {kind === 'quote' ? 'Solicitar cotización' : 'Iniciar sesión'}
            </h2>
            <p className="modal-card__subtitle">
              {kind === 'quote'
                ? 'Cuéntanos sobre tu proyecto y te responderemos en menos de 24 horas.'
                : 'Accede al portal de clientes de FUCOP para seguir tus proyectos.'}
            </p>
          </div>
          <button
            type="button"
            className="modal-card__close"
            aria-label="Cerrar ventana"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {submitted ? (
          <div className="modal-success">
            <p>
              {kind === 'quote'
                ? '¡Gracias! Recibimos tu solicitud de cotización. Nuestro equipo se pondrá en contacto contigo muy pronto.'
                : 'Solicitud recibida. En un entorno conectado al backend podrás acceder directamente a tu panel.'}
            </p>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={onClose}
            >
              Cerrar
            </button>
          </div>
        ) : kind === 'quote' ? (
          <form className="modal-form" onSubmit={handleSubmit}>
            <label className="modal-field">
              <span className="modal-field__label">Nombre completo</span>
              <input
                type="text"
                required
                placeholder="Ej. María Rodríguez"
                className="modal-field__input"
              />
            </label>

            <label className="modal-field">
              <span className="modal-field__label">Correo electrónico</span>
              <input
                type="email"
                required
                placeholder="nombre@empresa.com"
                className="modal-field__input"
              />
            </label>

            <label className="modal-field">
              <span className="modal-field__label">Tipo de proyecto</span>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="modal-field__select"
              >
                <option value="Software de automatización">
                  Software de automatización
                </option>
                <option value="Aplicaciones móviles">Aplicaciones móviles</option>
                <option value="Landing page">Landing page</option>
                <option value="Tienda online">Tienda online</option>
                <option value="Blog">Blog</option>
                <option value="Portafolio">Portafolio</option>
              </select>
            </label>

            <label className="modal-field">
              <span className="modal-field__label">Cuéntanos tu idea</span>
              <textarea
                required
                placeholder="Describe brevemente qué necesitas automatizar o construir..."
                className="modal-field__textarea"
              />
            </label>

            <label className="modal-legal-check">
              <input type="checkbox" required />
              <span>
                Acepto los{' '}
                <a
                  href="#terminos"
                  className="modal-legal-check__link"
                  onClick={(e) => {
                    e.preventDefault()
                    onClose()
                    onOpenLegal('terminos')
                  }}
                >
                  Términos y condiciones
                </a>{' '}
                y la{' '}
                <a
                  href="#privacidad"
                  className="modal-legal-check__link"
                  onClick={(e) => {
                    e.preventDefault()
                    onClose()
                    onOpenLegal('privacidad')
                  }}
                >
                  Política de privacidad
                </a>
                .
              </span>
            </label>

            <button type="submit" className="btn btn--primary btn--lg">
              Enviar solicitud
            </button>
          </form>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit}>
            <label className="modal-field">
              <span className="modal-field__label">Correo corporativo</span>
              <input
                type="email"
                required
                placeholder="usuario@empresa.com"
                className="modal-field__input"
              />
            </label>

            <label className="modal-field">
              <span className="modal-field__label">Contraseña</span>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="modal-field__input"
              />
            </label>

            <button type="submit" className="btn btn--primary btn--lg">
              Entrar al portal
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
