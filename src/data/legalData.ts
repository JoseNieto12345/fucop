export type LegalDocId = 'terminos' | 'cookies' | 'privacidad' | 'seguridad'

export interface LegalSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface CookieInventoryItem {
  name: string
  storage: string
  provider: string
  category: 'Estrictamente necesaria' | 'Preferencias' | 'Analítica (opcional)'
  purpose: string
  duration: string
}

export interface LegalDocument {
  id: LegalDocId
  eyebrow: string
  title: string
  subtitle: string
  updatedAt: string
  sections: LegalSection[]
}

export const LEGAL_NAV_ITEMS: { id: LegalDocId; label: string; hash: string }[] = [
  { id: 'terminos', label: 'Términos y condiciones', hash: '#terminos' },
  { id: 'cookies', label: 'Política de cookies', hash: '#cookies' },
  { id: 'privacidad', label: 'Privacidad', hash: '#privacidad' },
  { id: 'seguridad', label: 'Seguridad', hash: '#seguridad' },
]

export const COOKIE_INVENTORY: CookieInventoryItem[] = [
  {
    name: 'fucop_cookie_consent',
    storage: 'Cookie propia + localStorage',
    provider: 'FUCOP',
    category: 'Estrictamente necesaria',
    purpose:
      'Almacena tu decisión de consentimiento y las categorías de cookies habilitadas o rechazadas.',
    duration: '12 meses',
  },
  {
    name: 'fucop_session_state',
    storage: 'sessionStorage',
    provider: 'FUCOP',
    category: 'Estrictamente necesaria',
    purpose:
      'Mantiene el estado temporal de navegación entre secciones, modales de cotización y acceso al portal.',
    duration: 'Sesión del navegador',
  },
  {
    name: 'fucop_ui_preferences',
    storage: 'localStorage',
    provider: 'FUCOP',
    category: 'Preferencias',
    purpose:
      'Recuerda preferencias de interfaz elegidas por el usuario (por ejemplo, periodo del panel de métricas o filtro de sitios web).',
    duration: 'Persistente (si se habilita)',
  },
  {
    name: '_fucop_analytics',
    storage: 'Cookie propia',
    provider: 'FUCOP',
    category: 'Analítica (opcional)',
    purpose:
      'Permite recopilar métricas agregadas de navegación y rendimiento del sitio únicamente cuando otorgas tu consentimiento.',
    duration: '6 meses',
  },
]

export const LEGAL_DOCUMENTS: Record<LegalDocId, LegalDocument> = {
  terminos: {
    id: 'terminos',
    eyebrow: 'MARCO LEGAL',
    title: 'Términos y condiciones de uso',
    subtitle:
      'Condiciones aplicables al acceso, navegación, solicitud de cotizaciones y contratación de servicios digitales de FUCOP.',
    updatedAt: 'Última actualización: 26 de noviembre de 2026',
    sections: [
      {
        heading: '1. Objeto y aceptación',
        paragraphs: [
          'El presente sitio web es operado por FUCOP. Al acceder, navegar o enviar una solicitud a través de nuestros formularios de contacto o cotización, aceptas sujetarte a estos Términos y Condiciones, así como a nuestra Política de Privacidad y Política de Cookies.',
          'Si no estás de acuerdo con alguna de las disposiciones aquí descritas, te solicitamos abstenerte de utilizar este sitio y sus canales de solicitud.',
        ],
      },
      {
        heading: '2. Alcance de los servicios',
        paragraphs: [
          'FUCOP ofrece servicios profesionales de diseño, desarrollo e implementación tecnológica a la medida, los cuales incluyen de manera enunciativa más no limitativa:',
        ],
        bullets: [
          'Software de automatización de procesos operativos, reportes e integraciones internas.',
          'Aplicaciones móviles nativas o multiplataforma para iOS y Android.',
          'Sitios y aplicaciones web estáticas o dinámicas: landing pages, tiendas online, blogs y portafolios corporativos.',
          'Soporte técnico, mantenimiento evolutivo y optimización de plataformas digitales.',
        ],
      },
      {
        heading: '3. Cotizaciones y contratación',
        paragraphs: [
          'Las solicitudes enviadas mediante los botones "Solicitar cotización" o "Escríbenos" tienen carácter informativo y no generan obligación contractual ni cobro automático. Toda cotización formal se entrega por escrito detallando alcance técnico, cronograma, entregables, costos y esquema de pagos.',
          'El inicio de cualquier proyecto queda sujeto a la aprobación de la propuesta comercial correspondiente y a la confirmación del anticipo acordado entre las partes.',
        ],
      },
      {
        heading: '4. Propiedad intelectual',
        paragraphs: [
          'Todos los contenidos visibles en este sitio —incluyendo la marca FUCOP, logotipo, textos, diseño visual, iconos, gráficos y código fuente del sitio— son propiedad de FUCOP o se utilizan bajo licencia, quedando prohibida su reproducción o distribución no autorizada.',
          'Respecto a los desarrollos contratados a la medida, la titularidad o licencia de uso del código fuente y entregables se regirá por lo estipulado expresamente en el contrato o propuesta aprobada, respetando las licencias de componentes de código abierto de terceros que pudieran integrarse.',
        ],
      },
      {
        heading: '5. Obligaciones del usuario y cliente',
        paragraphs: [
          'El usuario se compromete a proporcionar información veraz y lícita en los formularios de contacto y a no utilizar el sitio para realizar pruebas de intrusión, envío automatizado de spam o cualquier actividad que afecte su disponibilidad o seguridad.',
          'En proyectos activos, el cliente será responsable de entregar oportunamente los insumos, accesos, textos, logotipos y validaciones necesarias para cumplir los plazos acordados.',
        ],
      },
      {
        heading: '6. Garantías, soporte y limitación de responsabilidad',
        paragraphs: [
          'FUCOP procura que la información publicada en este sitio sea precisa y permanezca disponible de forma continua; no obstante, no garantiza la ausencia absoluta de interrupciones técnicas derivadas de mantenimiento o causas de fuerza mayor.',
          'Las métricas de ejemplo mostradas en vistas previas del sitio (como paneles de automatización o indicadores ilustrativos) representan escenarios demostrativos de nuestras soluciones y pueden variar según la operación particular de cada empresa.',
        ],
      },
      {
        heading: '7. Modificaciones y contacto',
        paragraphs: [
          'FUCOP podrá actualizar estos Términos y Condiciones en cualquier momento para reflejar cambios en sus servicios o requerimientos normativos. La fecha de vigencia aparecerá indicada en la parte superior de este documento.',
          'Para cualquier duda relacionada con estos términos o con un proyecto en curso, puedes escribirnos mediante el botón "Solicitar cotización" disponible en toda la plataforma.',
        ],
      },
    ],
  },
  cookies: {
    id: 'cookies',
    eyebrow: 'TRANSPARENCIA DIGITAL',
    title: 'Política de cookies y tecnologías de almacenamiento',
    subtitle:
      'Información clara sobre qué cookies y claves de almacenamiento local utiliza el sitio de FUCOP, para qué sirven y cómo puedes administrarlas.',
    updatedAt: 'Última actualización: 26 de noviembre de 2026',
    sections: [
      {
        heading: '1. ¿Qué son las cookies y el almacenamiento local?',
        paragraphs: [
          'Las cookies son pequeños archivos de texto que el navegador guarda cuando visitas un sitio web. De forma complementaria, las aplicaciones web modernas utilizan mecanismos del navegador como localStorage y sessionStorage para conservar preferencias o el estado de la sesión sin necesidad de enviarlos en cada petición.',
        ],
      },
      {
        heading: '2. Categorías utilizadas en FUCOP',
        paragraphs: [
          'En este sitio priorizamos la privacidad y minimizamos los datos almacenados en tu dispositivo. Clasificamos las tecnologías utilizadas en tres categorías:',
        ],
        bullets: [
          'Estrictamente necesarias: indispensables para guardar tu elección de consentimiento y permitir la navegación básica y formularios.',
          'Preferencias de interfaz: opcionales; permiten recordar selecciones visuales dentro de la página (como el rango del panel de métricas o filtros de tipos de sitio web).',
          'Analítica y rendimiento: opcionales y desactivadas por defecto hasta que las aceptes expresamente; ayudan a entender de forma agregada qué secciones resultan más útiles.',
        ],
      },
      {
        heading: '3. Recursos externos y tipografía',
        paragraphs: [
          'El sitio carga la fuente tipográfica Inter desde Google Fonts (fonts.googleapis.com y fonts.gstatic.com) para mantener la fidelidad visual del diseño corporativo. FUCOP no utiliza cookies publicitarias ni redes de seguimiento de terceros.',
        ],
      },
      {
        heading: '4. Cómo gestionar o revocar tu consentimiento',
        paragraphs: [
          'Puedes modificar o retirar tu consentimiento en cualquier momento utilizando el botón "Configurar preferencias de cookies" disponible en esta página y en el pie de página del sitio.',
          'También puedes bloquear o eliminar cookies directamente desde la configuración de privacidad de tu navegador (Chrome, Edge, Firefox o Safari). Ten en cuenta que deshabilitar el almacenamiento estrictamente necesario impedirá recordar tu elección de consentimiento en futuras visitas.',
        ],
      },
    ],
  },
  privacidad: {
    id: 'privacidad',
    eyebrow: 'PROTECCIÓN DE DATOS',
    title: 'Política de privacidad',
    subtitle:
      'Cómo recopilamos, protegemos y utilizamos los datos que compartes con FUCOP al solicitar una cotización o contactarnos.',
    updatedAt: 'Última actualización: 26 de noviembre de 2026',
    sections: [
      {
        heading: '1. Datos que podemos recopilar',
        paragraphs: [
          'Únicamente solicitamos los datos de contacto necesarios para atender tus solicitudes de información, cotización o soporte:',
        ],
        bullets: [
          'Nombre completo y correo electrónico corporativo o personal.',
          'Tipo de servicio de interés y descripción general del proyecto que deseas desarrollar.',
          'Datos técnicos mínimos de sesión o consentimiento de cookies descritos en nuestra Política de Cookies.',
        ],
      },
      {
        heading: '2. Finalidad del tratamiento',
        paragraphs: [
          'Utilizamos tu información exclusivamente para preparar propuestas técnicas y cotizaciones a la medida, dar seguimiento a tus consultas y brindar acceso o soporte sobre proyectos contratados. FUCOP no vende ni comercializa bases de datos con terceros.',
        ],
      },
      {
        heading: '3. Derechos del titular',
        paragraphs: [
          'En todo momento puedes solicitar el acceso, rectificación, actualización o eliminación de tus datos de contacto enviando una solicitud a través de nuestros canales oficiales de contacto.',
        ],
      },
    ],
  },
  seguridad: {
    id: 'seguridad',
    eyebrow: 'CONFIANZA Y BUENAS PRÁCTICAS',
    title: 'Seguridad de la información',
    subtitle:
      'Principios técnicos que aplicamos tanto en nuestro sitio corporativo como en el software y sitios web que construimos para nuestros clientes.',
    updatedAt: 'Última actualización: 26 de noviembre de 2026',
    sections: [
      {
        heading: '1. Protección en tránsito y configuración segura',
        paragraphs: [
          'Nuestras aplicaciones web se diseñan bajo principios de mínimo privilegio, validación estricta de entradas y uso de cookies con atributos SameSite=Lax para reducir riesgos de exposición.',
        ],
      },
      {
        heading: '2. Arquitectura limpia y mantenible',
        paragraphs: [
          'Ya sea un sitio estático optimizado o una plataforma dinámica con base de datos y panel de control, implementamos prácticas de separación de responsabilidades, control de acceso y respaldo periódico para garantizar la continuidad operativa de tu negocio.',
        ],
      },
    ],
  },
}

/** Resolves a URL hash (e.g. "#terminos") into a LegalDocId if it matches a legal view. */
export function parseLegalHash(hash: string): LegalDocId | null {
  const normalized = hash.replace(/^#/, '').toLowerCase()
  if (
    normalized === 'terminos' ||
    normalized === 'cookies' ||
    normalized === 'privacidad' ||
    normalized === 'seguridad'
  ) {
    return normalized
  }
  return null
}
