# Checklist de Bugs y Optimización de Código

## 1. Bugs Lógicos y Casos Borde
- **Storage y navegador:** ¿Las lecturas a `localStorage` / `sessionStorage` y `JSON.parse` están protegidas con `try/catch` y validación de estructura? ¿Qué pasa en modo privado o con datos corruptos?
- **Eventos y limpieza:** ¿Todo `addEventListener`, `setInterval`, `setTimeout` o suscripción dentro de `useEffect` tiene su `return () => ...` de limpieza?
- **Formularios y modales:** ¿Los estados internos de formularios/modales se resetean al abrir/cerrar? ¿Hay riesgo de doble envío?
- **Rutas, hashes y anchors:** ¿Qué ocurre si `document.querySelector(href)` recibe un selector inválido o inexistente?

## 2. Rendimiento React & Vite
- **Granularidad de estado:** ¿Un cambio de estado frecuente o local (ej. hover, input, filtro) provoca re-render de toda la página (`App.tsx`) en lugar de vivir en el componente hijo?
- **Hooks:** ¿Existen dependencias faltantes o innecesarias en `useEffect` / `useMemo`?
- **Assets y carga inicial:** ¿Las imágenes fuera del primer pantallazo (*below the fold*) usan `loading="lazy"` y `decoding="async"`? ¿Hay SVGs enormes en línea o imágenes sin comprimir en `src/assets/`?
- **CSS y bundle:** ¿Hay reglas CSS redundantes, selectores muertos o librerías importadas parcialmente?

## 3. Mantenibilidad y Tipado
- **Duplicación (DRY):** ¿Hay bloques repetidos en componentes, datos o utilidades que convenga extraer a un helper?
- **TypeScript estricto:** ¿Existen `any`, aserciones inseguras (`as ...`) o tipos que podrían derivarse automáticamente?
- **Legibilidad:** ¿Las funciones tienen responsabilidad única y retornos tempranos (*early returns*)?
