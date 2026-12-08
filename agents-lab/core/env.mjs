import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const LAB_ROOT = resolve(import.meta.dirname, '..')

function stripInlineComment(rawValue) {
  const quote = rawValue[0]
  if (quote === '"' || quote === "'") {
    const endIndex = rawValue.indexOf(quote, 1)
    return endIndex === -1 ? rawValue.slice(1) : rawValue.slice(1, endIndex)
  }
  const commentIndex = rawValue.search(/\s+#/)
  return (commentIndex === -1 ? rawValue : rawValue.slice(0, commentIndex)).trim()
}

/**
 * Carga variables desde un archivo .env sin requerir dependencias externas.
 * No sobrescribe variables ya definidas en process.env.
 */
export function loadEnvFile(envPath = resolve(LAB_ROOT, '.env')) {
  if (!existsSync(envPath)) return

  const lines = readFileSync(envPath, 'utf8').split(/\r?\n/)
  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue

    const separatorIndex = line.indexOf('=')
    if (separatorIndex === -1) continue

    const key = line.slice(0, separatorIndex).trim()
    if (!key) continue

    const value = stripInlineComment(line.slice(separatorIndex + 1).trim())
    if (!(key in process.env)) {
      process.env[key] = value
    }
  }
}
