export interface CookiePreferences {
  necessary: true
  preferences: boolean
  analytics: boolean
  updatedAt: string
}

const CONSENT_STORAGE_KEY = 'fucop_cookie_consent'
const CONSENT_COOKIE_NAME = 'fucop_cookie_consent'
const ANALYTICS_COOKIE_NAME = '_fucop_analytics'
const UI_PREFERENCES_KEY = 'fucop_ui_preferences'
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365
const SIX_MONTHS_SECONDS = 60 * 60 * 24 * 180

function setBrowserCookie(name: string, value: string, maxAgeSeconds: number) {
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAgeSeconds}; SameSite=Lax`
}

function deleteBrowserCookie(name: string) {
  document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`
}

/** Reads previously saved cookie consent preferences, or null if the user has not chosen yet. */
export function loadCookiePreferences(): CookiePreferences | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>
    if (
      typeof parsed.preferences === 'boolean' &&
      typeof parsed.analytics === 'boolean'
    ) {
      return {
        necessary: true,
        preferences: parsed.preferences,
        analytics: parsed.analytics,
        updatedAt:
          typeof parsed.updatedAt === 'string'
            ? parsed.updatedAt
            : new Date().toISOString(),
      }
    }
    return null
  } catch {
    return null
  }
}

/** Persists consent choices to both localStorage and a first-party cookie, cleaning disabled optional storage. */
export function saveCookiePreferences(
  preferences: boolean,
  analytics: boolean,
): CookiePreferences {
  const payload: CookiePreferences = {
    necessary: true,
    preferences,
    analytics,
    updatedAt: new Date().toISOString(),
  }

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload))
    if (!preferences) {
      window.localStorage.removeItem(UI_PREFERENCES_KEY)
    }
  } catch {
    // Ignore storage quota errors in restricted browsing modes.
  }

  setBrowserCookie(
    CONSENT_COOKIE_NAME,
    JSON.stringify({ n: 1, p: preferences ? 1 : 0, a: analytics ? 1 : 0 }),
    ONE_YEAR_SECONDS,
  )

  if (analytics) {
    setBrowserCookie(ANALYTICS_COOKIE_NAME, 'enabled', SIX_MONTHS_SECONDS)
  } else {
    deleteBrowserCookie(ANALYTICS_COOKIE_NAME)
  }

  return payload
}

/** Stores a UI preference key only when the user has enabled preference cookies/storage. */
export function saveUiPreference(key: string, value: string) {
  const consent = loadCookiePreferences()
  if (!consent?.preferences) return
  try {
    const raw = window.localStorage.getItem(UI_PREFERENCES_KEY)
    const current = raw ? (JSON.parse(raw) as Record<string, string>) : {}
    current[key] = value
    window.localStorage.setItem(UI_PREFERENCES_KEY, JSON.stringify(current))
  } catch {
    // Ignore storage errors.
  }
}

/** Reads a saved UI preference when preference storage is consented. */
export function loadUiPreference(key: string): string | null {
  const consent = loadCookiePreferences()
  if (!consent?.preferences) return null
  try {
    const raw = window.localStorage.getItem(UI_PREFERENCES_KEY)
    if (!raw) return null
    const current = JSON.parse(raw) as Record<string, string>
    return typeof current[key] === 'string' ? current[key] : null
  } catch {
    return null
  }
}

const SESSION_STATE_KEY = 'fucop_session_state'

/** Saves temporary navigation/form context for the active browser session. */
export function saveSessionContext(service: string) {
  try {
    window.sessionStorage.setItem(
      SESSION_STATE_KEY,
      JSON.stringify({ selectedService: service }),
    )
  } catch {
    // Ignore storage errors in restricted modes.
  }
}

/** Reads temporary session context if previously saved during this tab session. */
export function loadSessionContext(): string | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_STATE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { selectedService?: unknown }
    return typeof parsed.selectedService === 'string'
      ? parsed.selectedService
      : null
  } catch {
    return null
  }
}
