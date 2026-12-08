import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { codeOptimizerAgent } from './agents/codeOptimizer.mjs'
import { graphicDesignerAgent } from './agents/graphicDesigner.mjs'
import { loadEnvFile } from './core/env.mjs'
import { executeAgent } from './core/llmClient.mjs'
import { loadGitDiffContext, loadProjectContext } from './core/projectReader.mjs'

// Registro de agentes: para escalar, añade nuevos agentes aquí.
const AGENTS = {
  [graphicDesignerAgent.id]: graphicDesignerAgent,
  [codeOptimizerAgent.id]: codeOptimizerAgent,
}

const LAB_ROOT = import.meta.dirname

function parseArgs(argv) {
  const args = {
    agent: 'designer',
    dryRun: false,
    save: false,
    diff: false,
    concise: false,
    full: false,
    focus: '',
    filter: '',
  }

  const readValue = (flag, inlineValue, nextToken) => {
    const val = inlineValue ?? nextToken
    if (!val || val.startsWith('--')) {
      throw new Error(`La opción ${flag} requiere un valor.`)
    }
    return val
  }

  for (let i = 0; i < argv.length; i++) {
    const token = argv[i]
    const eqIndex = token.indexOf('=')
    const flag = eqIndex === -1 ? token : token.slice(0, eqIndex)
    const inlineValue = eqIndex === -1 ? undefined : token.slice(eqIndex + 1)

    if (flag === '--dry-run') args.dryRun = true
    else if (flag === '--save') args.save = true
    else if (flag === '--diff') args.diff = true
    else if (flag === '--concise') args.concise = true
    else if (flag === '--full') args.full = true
    else if (flag === '--agent') {
      args.agent = readValue(flag, inlineValue, argv[i + 1])
      if (inlineValue === undefined) i++
    } else if (flag === '--focus') {
      args.focus = readValue(flag, inlineValue, argv[i + 1])
      if (inlineValue === undefined) i++
    } else if (flag === '--filter') {
      args.filter = readValue(flag, inlineValue, argv[i + 1])
      if (inlineValue === undefined) i++
    } else {
      throw new Error(`Opción desconocida: "${token}".`)
    }
  }
  return args
}

async function main() {
  loadEnvFile()
  const args = parseArgs(process.argv.slice(2))
  const agent = AGENTS[args.agent]

  if (!agent) {
    console.error(
      `Agente desconocido: "${args.agent}". Disponibles: ${Object.keys(AGENTS).join(', ')}`,
    )
    process.exit(1)
  }

  const repoRoot = resolve(LAB_ROOT, '..')
  const fucopRoot = resolve(repoRoot, 'fucop')

  let contextText = ''
  let includedFiles = []
  let isDiff = false

  if (args.diff) {
    const diffResult = loadGitDiffContext(repoRoot)
    if (diffResult.diffText) {
      contextText = diffResult.diffText
      isDiff = true
      console.log(`Ejecutando "${agent.name}" solo sobre git diff (ahorro máximo de tokens)...`)
    } else {
      console.log(
        `Aviso — --diff sin cambios contra HEAD (${diffResult.reason}); usando contexto compacto.`,
      )
    }
  }

  if (!isDiff) {
    const budget = args.full
      ? { maxChars: 64000, maxFileChars: 28000 }
      : { maxChars: 28000, maxFileChars: 12000 }

    const loaded = loadProjectContext(fucopRoot, {
      mode: agent.contextMode,
      ...budget,
      filter: args.filter,
    })
    contextText = loaded.contextText
    includedFiles = loaded.includedFiles

    console.log(
      `Ejecutando "${agent.name}" (${agent.contextMode}) sobre ${includedFiles.length} archivos de fucop...`,
    )
    if (loaded.truncatedFiles.length > 0) {
      console.log(`Aviso — archivos truncados por presupuesto: ${loaded.truncatedFiles.join(', ')}`)
    }
  }

  const output = await executeAgent(agent, {
    contextText,
    includedFiles,
    focusQuestion: args.focus,
    isDiff,
    concise: args.concise,
    dryRun: args.dryRun,
  })

  console.log('\n' + output)

  if (args.save) {
    const reportsDir = resolve(LAB_ROOT, 'reports')
    mkdirSync(reportsDir, { recursive: true })
    const timestamp = new Date().toISOString().replaceAll(':', '-').slice(0, 19)
    const reportPath = resolve(reportsDir, `${agent.id}-${timestamp}.md`)
    writeFileSync(reportPath, output, 'utf8')
    console.log(`\nReporte guardado en: ${reportPath}`)
  }
}

main().catch((error) => {
  console.error(`\nError: ${error.message}`)
  process.exit(1)
})
