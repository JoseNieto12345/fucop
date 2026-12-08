import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ALLOWED_EXTENSIONS = new Set(['.css', '.tsx', '.ts', '.html'])
const IGNORED_DIRS = new Set(['node_modules', 'dist', '.git', 'assets'])

function collectFiles(dirPath, rootPath, files = []) {
  for (const entry of readdirSync(dirPath)) {
    if (IGNORED_DIRS.has(entry)) continue

    const fullPath = join(dirPath, entry)
    const stats = statSync(fullPath)
    if (stats.isDirectory()) {
      collectFiles(fullPath, rootPath, files)
      continue
    }

    const dotIndex = entry.lastIndexOf('.')
    const ext = dotIndex === -1 ? '' : entry.slice(dotIndex)
    if (ALLOWED_EXTENSIONS.has(ext)) {
      files.push({
        relativePath: relative(rootPath, fullPath).replaceAll('\\', '/'),
        fullPath,
      })
    }
  }
  return files
}

function getPriority(path, mode) {
  if (mode === 'code') {
    if (path.endsWith('App.tsx') || path.includes('utils/')) return 0
    if (path.includes('components/')) return 1
    if (path.includes('data/') || path.endsWith('main.tsx')) return 2
    if (
      path.endsWith('package.json') ||
      path.endsWith('vite.config.ts') ||
      path.endsWith('eslint.config.js') ||
      path.endsWith('tsconfig.app.json')
    ) {
      return 3
    }
    if (path.endsWith('.css')) return 5
    return 4
  }

  if (path.endsWith('index.css') || path.endsWith('landing.css')) return 0
  if (path.endsWith('App.tsx') || path.endsWith('index.html')) return 1
  if (path.includes('components/')) return 2
  return 3
}

/**
 * Lee únicamente los cambios de `git diff` para minimizar el consumo de tokens.
 * Si no hay historial o diff rastreado, devuelve un aviso para usar contexto compacto.
 */
export function loadGitDiffContext(repoRoot, { maxChars = 18000 } = {}) {
  try {
    execFileSync('git', ['rev-parse', '--verify', 'HEAD'], {
      cwd: repoRoot,
      stdio: 'ignore',
    })
  } catch {
    return { diffText: '', reason: 'no-head' }
  }

  try {
    const diff = execFileSync(
      'git',
      ['diff', '--no-color', 'HEAD', '--', 'fucop/src', 'fucop/index.html'],
      { cwd: repoRoot, encoding: 'utf8', maxBuffer: 2 * 1024 * 1024 },
    ).trim()

    if (!diff) {
      return { diffText: '', reason: 'empty-diff' }
    }

    const truncated = diff.length > maxChars
    const diffText = truncated
      ? `${diff.slice(0, maxChars)}\n/* ...diff truncado a ${maxChars} caracteres... */`
      : diff

    return { diffText, truncated, reason: 'ok' }
  } catch {
    return { diffText: '', reason: 'git-error' }
  }
}

/**
 * Lee los archivos relevantes de un proyecto según el enfoque del agente ('design' o 'code'),
 * respetando un presupuesto económico por defecto para ahorrar tokens.
 */
export function loadProjectContext(
  projectRoot,
  {
    mode = 'design',
    maxChars = 28000,
    maxFileChars = 12000,
    filter = '',
  } = {},
) {
  const srcRoot = join(projectRoot, 'src')
  const extraRootFiles =
    mode === 'code'
      ? ['package.json', 'vite.config.ts', 'eslint.config.js', 'tsconfig.app.json']
      : ['index.html']

  const candidates = [
    ...extraRootFiles.map((fileName) => ({
      relativePath: fileName,
      fullPath: join(projectRoot, fileName),
    })),
    ...collectFiles(srcRoot, projectRoot),
  ]

  const normalizedFilter = filter.trim().toLowerCase()
  const filtered = candidates
    .filter((item) =>
      normalizedFilter
        ? item.relativePath.toLowerCase().includes(normalizedFilter)
        : true,
    )
    .sort(
      (a, b) =>
        getPriority(a.relativePath, mode) - getPriority(b.relativePath, mode),
    )

  const chunks = []
  const includedFiles = []
  const truncatedFiles = []
  let usedChars = 0

  for (const file of filtered) {
    let content = ''
    try {
      content = readFileSync(file.fullPath, 'utf8')
    } catch {
      continue
    }

    const header = `\n=== ARCHIVO: ${file.relativePath} ===\n`
    const remaining = maxChars - usedChars - header.length
    if (remaining <= 200) break

    const allowedForFile = Math.min(remaining, maxFileChars)
    const isTruncated = content.length > allowedForFile
    const snippet = isTruncated
      ? `${content.slice(0, allowedForFile)}\n/* ...archivo truncado por límite de contexto... */\n`
      : content

    if (isTruncated) {
      const percent = Math.round((allowedForFile / content.length) * 100)
      truncatedFiles.push(`${file.relativePath} (${percent}%)`)
    }

    chunks.push(header + snippet)
    includedFiles.push(file.relativePath)
    usedChars += header.length + snippet.length
  }

  return {
    includedFiles,
    truncatedFiles,
    contextText: chunks.join('\n'),
  }
}
