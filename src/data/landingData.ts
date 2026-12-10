import iconAutomation from '../assets/figma/icon-automation.svg'
import iconMobile from '../assets/figma/icon-mobile.svg'
import iconWeb from '../assets/figma/icon-web.svg'
import iconLanding from '../assets/figma/icon-landing.svg'
import iconEcommerce from '../assets/figma/icon-ecommerce.svg'
import iconBlog from '../assets/figma/icon-blog.svg'
import iconPortfolio from '../assets/figma/icon-portfolio.svg'

export interface NavLinkItem {
  label: string
  href: string
}

export interface DashboardStat {
  label: string
  value: string
  delta: string
}

export interface DashboardBar {
  height: number
  color: string
}

export interface DashboardRangeData {
  chipLabel: string
  stats: DashboardStat[]
  bars: DashboardBar[]
}

export interface ServiceCardItem {
  id: string
  title: string
  description: string
  icon: string
  href: string
}

export type WebArchitecture = 'all' | 'static' | 'dynamic'

export interface WebTypeCardItem {
  id: string
  title: string
  description: string
  icon: string
  architecture: ('static' | 'dynamic')[]
}

export interface WorkflowRowItem {
  label: string
  status: 'Completado' | 'En curso'
  completed: boolean
}

export interface StatItem {
  value: string
  label: string
}

export interface FooterColumn {
  heading: string
  links: { label: string; href: string }[]
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Desarrollo web', href: '#paginas-web' },
  { label: 'Apps móviles', href: '#servicios' },
  { label: 'Proyectos', href: '#automatizacion' },
  { label: 'Nosotros', href: '#nosotros' },
]

export const DASHBOARD_DATA: Record<'30d' | '90d', DashboardRangeData> = {
  '30d': {
    chipLabel: 'Últimos 30 días',
    stats: [
      { label: 'Tareas', value: '1,280', delta: '+12.5%' },
      { label: 'Horas ahorradas', value: '320 h', delta: '+8.1%' },
      { label: 'Eficiencia', value: '94%', delta: '+2.3%' },
    ],
    bars: [
      { height: 50, color: 'rgba(10, 92, 255, 0.35)' },
      { height: 80, color: 'rgba(10, 92, 255, 0.39)' },
      { height: 62, color: 'rgba(10, 92, 255, 0.43)' },
      { height: 104, color: 'rgba(10, 92, 255, 0.47)' },
      { height: 90, color: 'rgba(10, 92, 255, 0.51)' },
      { height: 120, color: 'rgba(10, 92, 255, 0.55)' },
      { height: 96, color: 'rgba(10, 92, 255, 0.59)' },
      { height: 128, color: 'rgba(10, 92, 255, 0.63)' },
      { height: 112, color: 'rgba(10, 92, 255, 0.67)' },
      { height: 140, color: '#0a5cff' },
      { height: 124, color: '#0a5cff' },
      { height: 150, color: '#0a5cff' },
    ],
  },
  '90d': {
    chipLabel: 'Últimos 90 días',
    stats: [
      { label: 'Tareas', value: '3,840', delta: '+18.4%' },
      { label: 'Horas ahorradas', value: '960 h', delta: '+14.2%' },
      { label: 'Eficiencia', value: '96%', delta: '+4.1%' },
    ],
    bars: [
      { height: 66, color: 'rgba(10, 92, 255, 0.35)' },
      { height: 92, color: 'rgba(10, 92, 255, 0.39)' },
      { height: 78, color: 'rgba(10, 92, 255, 0.43)' },
      { height: 116, color: 'rgba(10, 92, 255, 0.47)' },
      { height: 102, color: 'rgba(10, 92, 255, 0.51)' },
      { height: 132, color: 'rgba(10, 92, 255, 0.55)' },
      { height: 110, color: 'rgba(10, 92, 255, 0.59)' },
      { height: 138, color: 'rgba(10, 92, 255, 0.63)' },
      { height: 124, color: 'rgba(10, 92, 255, 0.67)' },
      { height: 146, color: '#0a5cff' },
      { height: 134, color: '#0a5cff' },
      { height: 154, color: '#0a5cff' },
    ],
  },
}

export const TRUSTED_COMPANIES = ['Vertex', 'Lumina', 'Orbital', 'Nimbus', 'Quantix']

export const SERVICE_CARDS: ServiceCardItem[] = [
  {
    id: 'automatizacion',
    title: 'Software de automatización',
    description:
      'Eliminamos las tareas repetitivas y tediosas con herramientas a la medida que ahorran horas de trabajo a tu equipo.',
    icon: iconAutomation,
    href: '#automatizacion',
  },
  {
    id: 'apps-moviles',
    title: 'Aplicaciones móviles',
    description:
      'Desarrollamos apps para iOS y Android, rápidas e intuitivas, listas para conectar con tus clientes en cualquier lugar.',
    icon: iconMobile,
    href: '#contacto',
  },
  {
    id: 'paginas-web',
    title: 'Páginas web',
    description:
      'Landing pages, tiendas online, blogs y portafolios, estáticos o dinámicos, diseñados para convertir visitas en clientes.',
    icon: iconWeb,
    href: '#paginas-web',
  },
]

export const WEB_TYPE_CARDS: WebTypeCardItem[] = [
  {
    id: 'landing',
    title: 'Landing page',
    description:
      'Una página enfocada en un objetivo: captar clientes y convertir visitas en ventas.',
    icon: iconLanding,
    architecture: ['static'],
  },
  {
    id: 'ecommerce',
    title: 'Tienda online',
    description:
      'Catálogo, carrito y pagos seguros para vender tus productos las 24 horas.',
    icon: iconEcommerce,
    architecture: ['dynamic'],
  },
  {
    id: 'blog',
    title: 'Blog',
    description:
      'Publica contenido fácilmente y atrae visitas con un sitio rápido y optimizado.',
    icon: iconBlog,
    architecture: ['static', 'dynamic'],
  },
  {
    id: 'portfolio',
    title: 'Portafolio',
    description:
      'Muestra tu trabajo con un diseño elegante que genera confianza.',
    icon: iconPortfolio,
    architecture: ['static'],
  },
]

export const WORKFLOW_ROWS: WorkflowRowItem[] = [
  { label: 'Captura de datos', status: 'Completado', completed: true },
  { label: 'Generación de reportes', status: 'Completado', completed: true },
  { label: 'Envío a clientes', status: 'En curso', completed: false },
]

export const AUTOMATION_BULLETS: string[] = [
  'Software a la medida de tus procesos',
  'Reportes y tareas automáticas sin errores',
  'Soporte y mantenimiento continuo',
]

export const STATS_ITEMS: StatItem[] = [
  { value: '100%', label: 'Desarrollo a la medida' },
  { value: '24/7', label: 'Soporte y mantenimiento' },
  { value: '4+', label: 'Tipos de sitios web' },
  { value: '2', label: 'Plataformas móviles: iOS y Android' },
]

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Servicios',
    links: [
      { label: 'Software a la medida', href: '#automatizacion' },
      { label: 'Apps móviles', href: '#servicios' },
      { label: 'Páginas web', href: '#paginas-web' },
      { label: 'Tiendas online', href: '#paginas-web' },
    ],
  },
  {
    heading: 'Empresa',
    links: [
      { label: 'Nosotros', href: '#nosotros' },
      { label: 'Carreras', href: '#contacto' },
      { label: 'Prensa', href: '#contacto' },
      { label: 'Contacto', href: '#contacto' },
    ],
  },
  {
    heading: 'Recursos',
    links: [
      { label: 'Blog', href: '#paginas-web' },
      { label: 'Preguntas frecuentes', href: '#contacto' },
      { label: 'Centro de ayuda', href: '#contacto' },
      { label: 'Soporte', href: '#contacto' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacidad', href: '#privacidad' },
      { label: 'Términos', href: '#terminos' },
      { label: 'Cookies', href: '#cookies' },
      { label: 'Seguridad', href: '#seguridad' },
    ],
  },
]
