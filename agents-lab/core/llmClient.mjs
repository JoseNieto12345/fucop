/**
 * Cliente LLM unificado para proveedores gratuitos (Google AI Studio y Ollama).
 * Incluye control de longitud de salida y estimación de tokens.
 */

const REQUEST_TIMEOUT_MS = 60_000

export function estimateTokens(text) {
  return Math.ceil((text?.length ?? 0) / 4)
}

async function callGemini({
  systemPrompt,
  userPrompt,
  model,
  apiKey,
  maxOutputTokens,
}) {
  if (!apiKey) {
    throw new Error(
      'Falta GEMINI_API_KEY en .env. Obtén una gratis en https://aistudio.google.com/apikey o cambia PROVIDER=ollama.',
    )
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature: 0.6,
        maxOutputTokens,
      },
    }),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Error de Gemini API (${response.status}): ${errorText}`)
  }

  const data = await response.json()
  const candidate = data.candidates?.[0]
  const text = candidate?.content?.parts
    ?.map((part) => part.text ?? '')
    .join('')
    .trim()

  if (!text) {
    const reason =
      data.promptFeedback?.blockReason ||
      candidate?.finishReason ||
      'sin contenido de texto'
    throw new Error(`Gemini API no devolvió respuesta (${reason}).`)
  }
  return text
}

async function callOllama({
  systemPrompt,
  userPrompt,
  model,
  baseUrl,
  maxOutputTokens,
}) {
  const endpoint = `${baseUrl.replace(/\/$/, '')}/api/chat`
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    body: JSON.stringify({
      model,
      stream: false,
      options: { num_predict: maxOutputTokens },
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    }),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Error de Ollama (${response.status}): ${errorText}`)
  }

  const data = await response.json()
  const text = data.message?.content?.trim()
  if (!text) {
    throw new Error('Ollama respondió sin contenido.')
  }
  return text
}

const PROVIDERS = {
  gemini: (params) =>
    callGemini({
      ...params,
      model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
      apiKey: process.env.GEMINI_API_KEY,
    }),
  ollama: (params) =>
    callOllama({
      ...params,
      model: process.env.OLLAMA_MODEL || 'qwen2.5:7b',
      baseUrl: process.env.OLLAMA_URL || 'http://localhost:11434',
    }),
}

/**
 * Ejecuta un agente contra el proveedor configurado aplicando tope de salida.
 */
export async function executeAgent(
  agent,
  {
    contextText,
    includedFiles,
    focusQuestion,
    isDiff = false,
    concise = false,
    dryRun = false,
  },
) {
  const maxOutputTokens = concise ? 650 : 1400
  const systemPrompt = concise
    ? `${agent.systemPrompt}\n\nMODO CONCISO: Máximo 5 viñetas prioritarias, directo al punto y sin repetir código que no cambia.`
    : agent.systemPrompt

  const task = focusQuestion || agent.defaultTask
  const contextLabel = isDiff
    ? 'Cambios recientes (git diff):'
    : `Archivos analizados (${includedFiles.length}): ${includedFiles.join(', ')}`

  const userPrompt = [
    `Solicitud del usuario: ${task}`,
    contextLabel,
    '',
    contextText,
  ].join('\n')

  const inputTokensEst = estimateTokens(systemPrompt) + estimateTokens(userPrompt)
  const providerName = (process.env.PROVIDER || 'gemini').toLowerCase()

  if (dryRun) {
    return [
      `[DRY-RUN] Agente: ${agent.name} | Proveedor: ${providerName}`,
      `Tokens estimados entrada: ~${inputTokensEst} | Tope salida: ${maxOutputTokens} tokens`,
      `Modo contexto: ${isDiff ? 'git diff' : 'archivos'} | Modo conciso: ${concise ? 'sí' : 'no'}`,
      '',
      'Vista previa del prompt:',
      userPrompt.slice(0, 600) + (userPrompt.length > 600 ? '\n... (truncado en dry-run)' : ''),
    ].join('\n')
  }

  const runner = PROVIDERS[providerName]
  if (!runner) {
    throw new Error(
      `Proveedor no soportado: "${providerName}". Usa "gemini" u "ollama".`,
    )
  }

  const output = await runner({ systemPrompt, userPrompt, maxOutputTokens })
  const outputTokensEst = estimateTokens(output)
  return `${output}\n\n---\n_Consumo estimado: ~${inputTokensEst} entrada / ~${outputTokensEst} salida (tope ${maxOutputTokens})._`
}
