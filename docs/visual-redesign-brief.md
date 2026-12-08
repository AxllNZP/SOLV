# SOLV QUEST: brief de dirección visual

Registra las decisiones aprobadas para el rediseño. Lo que figura en "Pendiente de validación" no está decidido.

## Decisiones aprobadas

### Prioridad e identidad
- **Prioridad del sitio:** herramientas gratuitas primero; servicios profesionales como segunda línea.
- **Identidad:** taller técnico independiente, no una plantilla genérica de SaaS o agencia.
- **Estética:** oscura, minimalista y neutral, con personalidad tecnológica.
- **Marca:** se mantiene la identidad SOLV QUEST. Los recursos de logo existentes se revisan antes de proponer redibujarlos.
- **Idiomas:** español e inglés.

### Alcance
Rediseño incremental, empezando por **Home, Navbar y Footer**.

### Movimiento
La web debe sentirse viva, fluida y cuidada, pero no recargada. El movimiento refuerza la identidad y facilita la comprensión.

| Elemento | Dirección | Límites |
| --- | --- | --- |
| Introducción del logotipo SOLV QUEST | Construcción digital y transición fluida hacia Home (ver detalle abajo) | Breve, se puede omitir y no se repite sin necesidad |
| Tarjeta personal (presentación del fundador) | Detalles digitales inspirados en Matrix | Con moderación, sin perjudicar la lectura |
| Botones, enlaces, tarjetas y navegación | Microinteracciones cuidadas | — |
| Desplazamiento | Transiciones y revelaciones | No animar todo a la vez |
| Productos | Demostraciones animadas funcionales | Solo cuando aporten valor |

**En todo el movimiento:** respetar `prefers-reduced-motion`, el rendimiento móvil y la accesibilidad.

### Introducción animada del logotipo
- El logotipo **SOLV QUEST** se forma mediante un efecto de construcción digital (se admiten recursos de escaneo o fragmentos).
- Termina con una transición fluida hacia la Home.
- Duración breve.
- Es opcional: se puede omitir y no bloquea el acceso.
- No se repite sin necesidad.
- Tiene una alternativa para quienes usan `prefers-reduced-motion`.

### Tarjeta personal
Es la sección de presentación del fundador y desarrollador independiente de SOLV QUEST.

## Restricciones vigentes del proyecto (`CLAUDE.md`)
- Exportación estática con Next.js; sin dependencias externas innecesarias.
- Inglés como idioma del HTML estático y de los metadatos; español mediante el selector, en las mismas rutas.
- Paleta vigente: fondo `#0B0F19` con acentos `#3B82F6` y `#06B6D4`. Sus posibles cambios están pendientes.
- Requisitos de aprobación de Google AdSense.

## Pendiente de validación

### Identidad visual
- **Color:** sin cambios de paleta aprobados. Falta definir cómo se traduce "neutral" y qué función tiene cada acento.
- **Tipografía:** sin decisión. Ni mantener Plus Jakarta Sans (la actual) ni cambiar a Archivo (propuesta) está aprobado.
- **Logo:** en `public/` hay `logo-icon.webp`, `logo-horizontal.webp` y `og-image.webp`, y no hay versión SVG del logo. El horizontal y la imagen para redes tienen fondo negro incrustado. Falta revisarlos todos y saber si existe un original vectorial o transparente.
- **Uso del nombre:** falta definir cuándo usar "SOLV" y cuándo "SOLV QUEST". La introducción animada ya está definida con SOLV QUEST.

### Contenido
- Titular y estructura de la Home, en ambos idiomas.
- Qué productos tendrán demostración y qué mostrará cada una.

### Técnica
- Cómo se implementan las animaciones.
- Introducción animada: duración exacta, cómo se omite, con qué frecuencia aparece y cómo se recuerda; si eso afecta a las políticas de privacidad o cookies.
- En qué consiste la alternativa de la introducción para `prefers-reduced-motion`.
- Presupuesto de rendimiento móvil y cómo se medirá.

## Problemas detectados en el diagnóstico (a resolver en el rediseño)
Son hallazgos, no soluciones aprobadas.

- El titular ocupa demasiado y los productos aparecen tarde y sin imagen.
- El exceso de tarjetas iguales debilita la jerarquía.
- El texto blanco sobre los dos acentos no alcanza el contraste AA para texto normal.
- La navegación móvil omite secciones y tiene áreas táctiles pequeñas.
- En español, el título de la pestaña sigue en inglés.
