# Rúbrica de Diseño Gráfico y UI/UX

Usa esta guía como checklist rápido al auditar un proyecto web.

## 1. Jerarquía y Tipografía
- ¿El `h1` domina claramente la primera pantalla frente al `h2` y al texto de apoyo?
- ¿Los párrafos mantienen un ancho cómodo de lectura (aprox. 55–75 caracteres por línea)?
- ¿Existe contraste suficiente entre pesos (`400` vs `600/700`) y tamaños?
- ¿La fuente declarada en `--font-sans` realmente se está cargando (por ejemplo Google Fonts / fuente local) o está cayendo en el fallback del sistema?

## 2. Color, Superficies y Contraste
- ¿Hay un color primario dominante, un neutro oscuro para lectura y superficies diferenciadas sin saturar?
- ¿Los textos secundarios (`muted` / `subtle`) mantienen al menos contraste 4.5:1 sobre su fondo?
- ¿Los degradados, bordes y sombras aportan profundidad o añaden ruido visual?

## 3. Ritmo y Composición
- ¿Las secciones alternan densidad visual (bloques amplios vs. grillas de tarjetas) o todas se sienten repetitivas?
- ¿El padding vertical y lateral (`section-container`) respira igual de bien en `1440px`, `1024px` y `390px`?
- ¿Los bordes redondeados (`border-radius`) y sombras son consistentes entre botones, tarjetas, badges y modales?

## 4. UX, Conversión y Copy Visual
- ¿El Hero comunica propuesta de valor + acción principal arriba del pliegue (*above the fold*)?
- ¿Compiten demasiados botones o enlaces en el mismo bloque?
- ¿Las tarjetas tienen textos escaneables (título corto + 1–2 líneas) en vez de muros de texto?

## 5. Responsive y Navegación en Vivo
- Revisar que el navbar no se rompa o desborde entre `768px` y `1200px`.
- Revisar que no exista scroll horizontal inesperado en móvil (`390px`).
- Verificar que imágenes, mockups e iconos mantengan nitidez y proporción.
