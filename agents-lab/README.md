# Agents Lab (Base modular gratuita para practicar agentes)

Este directorio es un laboratorio ligero en **Node.js puro (sin `npm install`)** para ejecutar agentes especializados sobre `fucop` cuidando al máximo el gasto de tokens.

## Agentes disponibles

1. **`designer`** (`agents/graphicDesigner.mjs`): Director de Arte y Diseñador Gráfico & UI/UX.
2. **`optimizer`** (`agents/codeOptimizer.mjs`): Programador Senior, Cazador de Bugs & Optimizador.

## Opciones para ahorrar tokens

- **Presupuesto compacto por defecto:** limita la entrada a `28,000` caracteres (~7,000 tokens) en lugar de enviar todo el repo. Usa `--full` solo cuando necesites contexto amplio (`64,000` chars).
- **`--diff`:** envía únicamente `git diff` contra `HEAD` (ideal tras hacer un commit inicial en Git; reduce el gasto un 70–90 %).
- **`--concise`:** limita la salida a `650` tokens (5 viñetas directas, sin repetir código sin cambios).
- **`--filter <texto>`:** lee solo los archivos cuyo nombre coincida (ej. `--filter Hero`).

## Cómo probarlo hoy

```powershell
cd agents-lab

# Ver estimado de tokens sin gastar API
node run.mjs --agent designer --dry-run --concise
node run.mjs --agent optimizer --dry-run --concise

# Revisar solo cambios recientes (requiere primer commit en Git)
node run.mjs --agent optimizer --diff --concise
```

### Conectar un modelo gratuito
Copia `.env.example` a `.env` y elige:
- **Google AI Studio (capa gratuita):** `PROVIDER=gemini` y `GEMINI_API_KEY=...` (crea una en `https://aistudio.google.com/apikey`).
- **Ollama (local y gratis, sin límites):** `PROVIDER=ollama` y descarga un modelo (`ollama pull qwen2.5:7b`).
