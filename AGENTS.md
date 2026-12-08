---
description: Reglas de eficiencia de tokens y alcance de trabajo para fucop-1.
---

# Eficiencia de Tokens en `fucop-1`

- **Lectura dirigida:** busca con `Select-String` y lee solo rangos de líneas necesarios; evita leer `fucop/src/styles/landing.css` completo si solo tocas una sección.
- **Subagentes con criterio:** no lances subagentes para tareas simples o de 1–2 archivos; resuélvelas directo en el hilo principal.
- **Respuestas concisas:** ve al grano con los cambios clave y links clicables; evita repetir código que no cambió.
- **Verificación selectiva:** ejecuta `npm --prefix fucop run lint` y `build` solo cuando modifiques archivos en `fucop/`.
