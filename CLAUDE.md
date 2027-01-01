# CLAUDE.md

Guía para Claude al trabajar en este repositorio. Última revisión: julio 2026.

## Qué es este proyecto

Web de **Eraldia** (eraldia.com), consultoría tecnológica, de transformación
digital, inteligencia artificial y ciberseguridad, con un equipo que trabaja
desde Bilbao. La web está construida con Astro.

- **Tagline:** *Lleva tu empresa al siguiente nivel con tecnología.*
- **Nombre:** de *eraldatu* («transformar» en euskera) y de poner tu empresa al día.
- **Posicionamiento:** trato directo, alcance acordado por escrito y resultados
  medibles. La voz de Eraldia usa la primera persona del plural.

**Oferta:** tres pilares, ciberseguridad, transformación digital e IA, con la estrategia
de negocio (Strategy) como eje transversal. La transformación digital se apoya en el
CRM/ERP de Eraldia: no anunciar en una ficha funciones que el sistema no tenga.

Las áreas se definen en `src/service-areas.ts`. Las fichas viven en
`src/content/servicios/` y declaran su `area` en el front matter.

## Documentación de empresa

La estrategia, los precios internos y los procesos comerciales se mantienen en el [repositorio privado de gestión](https://github.com/Eraldia/docs).

## Estrategia web (SEO + GEO)

Detalle en [`docs/PLAN-DE-CONTENIDOS.md`](docs/PLAN-DE-CONTENIDOS.md). Tres capas:

1. **SEO local** — foco geográfico en **Bilbao / País Vasco y Andalucía**
   (Sevilla, Málaga): landings locales permanentes, Google Business Profile,
   schema `LocalBusiness`/`ProfessionalService` con `areaServed`.
2. **Autoridad temática** — ser la web que mejor responde a "IA para pymes" en
   español: clusters por sector, por problema, y de dinero/decisión (precios,
   plazos, ayudas), con interlinking y profundidad real.
3. **GEO** (motores generativos: ChatGPT, Perplexity, Gemini, AI Overviews) —
   ser la fuente citada: respuesta directa al inicio de cada post, cifras con
   fecha, FAQs con schema `FAQPage`, autor visible y consistente, `llms.txt`,
   robots.txt abierto a crawlers de IA.

**Principio rector:** poca competencia local → no hace falta volumen masivo,
sino pocas piezas muy buenas, muy concretas y muy locales, con constancia.

### Pipeline de contenidos

Detalle en [`docs/PIPELINE-CONTENIDOS.md`](docs/PIPELINE-CONTENIDOS.md).

- Cadencia: **1 post cada 3 días**, publicado automáticamente por
  `.github/workflows/publish-content.yml` + `tools/publish-next.mjs` (sin IA en
  producción).
- La cola vive en `content-queue/posts/` (`NN-slug.md` + `NN-slug.linkedin.md`);
  el prefijo numérico marca el orden y el script pone la fecha al publicar.
- La generación se hace por lotes en sesiones de Claude; cuando queden ≤2
  piezas, un issue `rellenar-cola` lo avisa.
- Cada post sigue la **plantilla GEO** (§6 del plan): respuesta directa en las
  2–3 primeras frases, cifras con año, FAQs al final, listas/tablas, autor con
  enlace a `/sobre-mi`, una frase citable, y al menos un enlace a una landing
  local y a un servicio.

## Reglas de contenido (obligatorias)

- **Nunca inventar clientes ni casos.** Si no hay caso real publicable, no se
  escribe la pieza de caso (anonimizado o piloto propio, indicándolo).
- **No prometer porcentajes de ahorro** sin casos reales detrás.
- **Sin estereotipos regionales** (gastronomía, folclore): la localización se
  hace con sectores, ayudas y cercanía real.
- **Euskera: solo unas palabras** donde aporte (un saludo, la etimología de
  *eraldia*), nunca párrafos.
- **Cifras y precios siempre con año** ("precios de 2026"). Las piezas de
  precios y ayudas se actualizan cada 6 meses (`dateModified`).
- **Ayudas/subvenciones:** verificar la convocatoria vigente antes de redactar,
  o citarlas de forma genérica con enlace a la fuente.
- Todo el contenido público va en castellano, en el tono de la marca: llano,
  concreto, sin humo.

## Reglas de ingeniería

- **Cambios quirúrgicos.** El diff debe ser tan pequeño como permita la tarea:
  no tocar código fuera de lo pedido, no reformatear de paso, mantener el
  estilo existente.
- **Simplicidad ante todo.** Escribir el mínimo código que resuelve el
  problema actual, no el que cubriría hipotéticos casos futuros. Sin
  abstracciones, manejo de errores ni configuración que no tengan una
  necesidad real ya presente.
- **Verificar, no asumir.** Al arreglar un bug, reproducirlo primero y
  comprobar que el cambio lo soluciona (test, build, o prueba manual en
  `npm run dev`/`npm run build`) antes de darlo por cerrado.
- **Depurar la causa, no el síntoma.** Ante un fallo, leer el error completo
  y entender por qué ocurre antes de cambiar nada; no envolver el problema en
  comprobaciones que lo oculten.

## Identidad visual

La web aplica el manual de marca 1.0. El manual completo, los logos y los tokens están
en `comercial/brand/` del repositorio privado de gestión; si algo no cuadra, manda el manual.

- **Símbolo:** cuatro piezas iguales, una girada. Tres son los pilares, en el orden de
  `SERVICE_AREA_IDS`; la cuarta, la que gira y va en color, es la estrategia de negocio.
  La geometría está en `src/pieces.ts` y la usan `Symbol`, `Pattern` y `AreaPiece`. El
  nombre es un dibujo (`Brand.astro`): no se escribe con ninguna tipografía.
- **Color:** tres fondos (`.noche`, `.bosque`, `.claro`) que redefinen los mismos papeles
  (`--fondo`, `--texto`, `--filete`, `--accion`, `--enlace`…) en `_variables.scss`. Los
  componentes usan papeles, no colores. El lima nunca va sobre claro; ahí se usa hoja.
  Ámbar es para avisos y teja para errores.
- **Tipografía:** Space Grotesk 600 en títulos e Inter en textos. Sin cursivas. Mínimo 14 px.
- **Formas:** filetes de 1 px, esquinas de 2 px en botones y campos, flechas de 2 px. Sin
  sombras, sin emojis y sin iconos de relleno.
- **Fotos:** gente trabajando con luz natural, con el pie «Imagen de archivo» si lo es.
- **Estilos:** `_base` (tipografía), `_layout` (cabecera, encabezado, pie), `_components`
  (botones, listas, formularios, texto largo) y `_pages` (lo propio de cada página).

## Desarrollo

```bash
npm install       # instalar dependencias
npm run dev       # servidor local (http://localhost:4321)
npm run build     # build de producción en ./dist
npm run preview   # previsualizar el build
```

### Estructura

- `src/pages/` — páginas Astro (index, servicios, casos, sobre-mi, blog, tags,
  categorias, 404, atom.xml)
- `src/content/` — colecciones Markdown: `blog/`, `servicios/`, `sectores/`
- `src/layouts/BaseLayout.astro` — head SEO, header, footer
- `src/consts.ts` — constantes globales (título, tagline, email, Formspree ID,
  LinkedIn)
- `src/styles/` — SCSS (identidad visual en `_variables.scss`)
- `content-queue/posts/` — cola editorial pendiente de publicar
- `tools/publish-next.mjs` — script de publicación (Node sin dependencias)
- `docs/` — plan y pipeline de contenidos, guía de publicación

### Despliegue

Provisional: GitHub Pages en cada push a `main` (subcarpeta `/eraldia-web/`,
con `ASTRO_SITE`/`ASTRO_BASE` en el workflow). Plan de producción: Cloudflare
Pages con `eraldia.com` — pasos en [`docs/PUBLICACION.md`](docs/PUBLICACION.md).

### TODOs de configuración (en `src/consts.ts`)

- `FORMSPREE_ID` — vacío; el formulario de leads no está activo aún.
- `CONTACT_EMAIL` — cambiar a `hola@eraldia.com` cuando el correo del dominio
  esté activo.
- `LEGAL_OWNER`, `LEGAL_NIF`, `LEGAL_ADDRESS` — variables de compilación de Cloudflare;
  salen en el aviso legal y en la política de privacidad. No escribir los datos en el
  repositorio: es público.
- `TURNSTILE_SITE_KEY` — vacío; el antispam está apagado hasta ponerlo (ver
  [`docs/PUBLICACION.md`](docs/PUBLICACION.md)).
- `LINKEDIN_URL` — vacío; necesario para el footer y para el NAP consistente.
