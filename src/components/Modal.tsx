import { useEffect, useState, type FormEvent } from 'react'
import type { LegalDocId } from '../data/legalData'

export type ModalKind = 'quote' | 'login' | null

interface ModalProps {
  kind: ModalKind
  defaultService: string
  onClose: () => void
  onOpenLegal: (docId: LegalDocId) => void
}

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

/** Accessible dialog for requesting a project quote or signing into the client portal. */
export function Modal({
  kind,
  defaultService,
  onClose,
  onOpenLegal,
}: ModalProps) {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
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

  const handleQuoteSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    const form = event.currentTarget
    const formData = new FormData(form)

    // Honeypot anti-spam: silently accept if a bot checks the hidden field.
    if (formData.get('botcheck')) {
      setSubmitted(true)
      return
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    if (!accessKey) {
      setErrorMessage('Falta configurar la clave de envío del formulario.')
      return
    }

    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const selectedService = String(formData.get('service') ?? service).trim()
    const message = String(formData.get('message') ?? '').trim()

    setIsSubmitting(true)
    setErrorMessage(null)

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Nueva cotización FUCOP: ${selectedService}`,
          from_name: 'Formulario FUCOP',
          replyto: email,
          name,
          email,
          service: selectedService,
          message,
        }),
      })

      const data = (await response.json()) as {
        success?: boolean
        message?: string
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'No se pudo enviar tu solicitud. Intenta de nuevo.',
        )
      }

      form.reset()
      setSubmitted(true)
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Error de conexión al enviar. Intenta de nuevo en unos segundos.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleLoginSubmit = (event: FormEvent<HTMLFormElement>) => {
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
          <form className="modal-form" onSubmit={handleQuoteSubmit}>
            <input
              type="checkbox"
              name="botcheck"
              className="modal-honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <label className="modal-field">
              <span className="modal-field__label">Nombre completo</span>
              <input
                type="text"
                name="name"
                required
                disabled={isSubmitting}
                placeholder="Ej. María Rodríguez"
                className="modal-field__input"
              />
            </label>

            <label className="modal-field">
              <span className="modal-field__label">Correo electrónico</span>
              <input
                type="email"
                name="email"
                required
                disabled={isSubmitting}
                placeholder="nombre@empresa.com"
                className="modal-field__input"
              />
            </label>

            <label className="modal-field">
              <span className="modal-field__label">Tipo de proyecto</span>
              <select
                name="service"
                value={service}
                disabled={isSubmitting}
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
                name="message"
                required
                disabled={isSubmitting}
                placeholder="Describe brevemente qué necesitas automatizar o construir..."
                className="modal-field__textarea"
              />
            </label>

            <label className="modal-legal-check">
              <input type="checkbox" required disabled={isSubmitting} />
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

            {errorMessage && (
              <p className="modal-error" role="alert">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              className="btn btn--primary btn--lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Enviando...' : 'Enviar solicitud'}
            </button>
          </form>
        ) : (
          <form className="modal-form" onSubmit={handleLoginSubmit}>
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
