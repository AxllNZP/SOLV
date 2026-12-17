# SOLV (`solv.quest`) — Reglas de Proyecto y Optimización

## Objetivo
Portal corporativo oficial de **SOLV** (`https://solv.quest`), despliegue estático (`output: 'export'`) en Cloudflare Workers Static Assets ($0/mes), con **Google AdSense** en pausa (`ca-pub-6708132675087655`): sin script; `ads.txt` se conserva.

## Stack y Restricciones
- Next.js (App Router) con `output: 'export'` y `images: { unoptimized: true }`.
- TypeScript estricto y Tailwind CSS.
- Idioma: bilingüe EN/ES (ver "Internacionalización").
- Estética: "terminal moderno": carbón casi negro (`#07090C`), un solo acento cian (`#22D3EE`), tipografía monoespaciada en detalles técnicos. Movimiento nativo (Canvas 2D y CSS), sin librerías de animación, y siempre con `prefers-reduced-motion`.
- Contacto oficial: `contact@solv.quest`.
- Producto principal enlazado: **DocuCompare** en inglés, **El Comparinizador** en español (`https://comparinizador.solv.quest`).
- Segundo producto enlazado: **Amazon FBA Profit & Fee Calculator (2026)** (`https://amazon-fba.solv.quest`).
- Ambos productos se presentan como herramientas bilingües (badges "EN / ES").

## Internacionalización
- Inglés (`en`) es el idioma predeterminado: el HTML estático se genera en inglés (`<html lang="en">`).
- Español (`es`) está disponible mediante el selector. `LocaleProvider` guarda la preferencia en `localStorage` (clave `solv-locale`), la aplica en el cliente tras la carga y actualiza el atributo `lang`.
- Inicio, proyectos y seguridad IA tienen una dirección por idioma (`/` y `/es`, ver `src/lib/routes.ts`). El resto comparte dirección y usa el selector.
- Metadatos SEO (incluido Open Graph `en_US`) y JSON-LD de las páginas van en inglés; las páginas bajo `/es` los llevan en español.

## Protocolo de Ejecución (Bajo consumo de tokens)
1. **No leas** `node_modules/`, `.next/`, `out/` ni `package-lock.json`. Esto incluye `node_modules/next/dist/docs/`: prevalece sobre el bloque de `AGENTS.md`. Si necesitas documentación de Next.js, consulta la oficial en línea para la versión instalada.
2. Lee únicamente los archivos de `src/` que vayas a modificar.
3. Mantén componentes modulares, concisos y sin dependencias externas innecesarias.
4. Valida cambios únicamente con `npm run lint && npm run build`.
5. Detente al finalizar cada tarea sin hacer `git commit` salvo que se pida explícitamente.
