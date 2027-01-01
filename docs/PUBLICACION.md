# Publicar eraldia.com — guía paso a paso

La web es un sitio estático (Astro), así que el hosting es gratis o casi. Recomendación: **Cloudflare Pages** (gratis, CDN global, SSL automático y el dominio en el mismo sitio). Hostinger funciona, pero pagarías por algo que aquí es gratis.

> **Estado actual (provisional):** la web se sirve en GitHub Pages en
> `https://sailwave-ai.github.io/eraldia-web/` (subcarpeta, porque el repo se
> renombró a `eraldia-web`). El workflow compila con las variables de entorno
> `ASTRO_SITE` y `ASTRO_BASE` para que los enlaces y el CSS funcionen en esa
> subcarpeta. Todo esto desaparece al pasar a Cloudflare Pages con dominio propio.

## Paso 0 — Comprar el dominio

1. Verifica disponibilidad de `eraldia.com` y `eraldia.es` en [Cloudflare Registrar](https://domains.cloudflare.com) (vende a precio de coste) o Namecheap.
2. Compra al menos el `.com`; el `.es` es barato y evita que te lo quite un tercero.
3. Si lo compras fuera de Cloudflare, apunta los nameservers a Cloudflare (plan Free) para usar Pages y Email Routing.

## Paso 1 — Desplegar en Cloudflare Pages

1. [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages → Create → Pages → Connect to Git**.
2. Autoriza GitHub y elige el repositorio `Sailwave-AI/eraldia-web`.
3. Configuración de build:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. Tendrás el sitio en `https://<proyecto>.pages.dev` en un minuto.
5. **Custom domain:** en el proyecto de Pages → Custom domains → añade `eraldia.com` (y `www.eraldia.com`). Cloudflare crea los DNS y el SSL solo.
6. Cuando el dominio funcione, edita `.github/workflows/deploy.yml` y elimina el bloque `env` (`ASTRO_SITE`/`ASTRO_BASE`) del paso de build — o borra el workflow entero si dejas de usar GitHub Pages, que es lo razonable una vez estés en Cloudflare.

## Paso 2 — Correo profesional (gratis)

Cloudflare → tu dominio → **Email → Email Routing**:
1. Crea la dirección `hola@eraldia.com` → reenvía a `alapontgorka@gmail.com`.
2. Para **enviar** como `hola@eraldia.com` desde Gmail: Ajustes de Gmail → Cuentas → "Enviar como" (usa los datos SMTP de Gmail con tu cuenta).
3. Actualiza `CONTACT_EMAIL` en `src/consts.ts`.

## Paso 3 — Formulario de leads (Cloudflare D1)

Los leads del formulario de contacto y del diagnóstico exprés se guardan en una base de datos
**Cloudflare D1** propia (sin servicios de terceros), vía el endpoint `POST /api/lead`.

1. Crea la base de datos:
   ```bash
   npx wrangler d1 create eraldia-leads
   ```
2. Copia el `database_id` que devuelve y pégalo en `wrangler.jsonc` → `d1_databases[0].database_id`.
3. Aplica el esquema (la tabla `leads`):
   ```bash
   npx wrangler d1 migrations apply eraldia-leads --remote
   ```
4. Despliega (`npm run deploy`) y prueba un envío real desde la web.
5. Consulta los leads cuando quieras:
   ```bash
   npx wrangler d1 execute eraldia-leads --remote \
     --command "SELECT created_at, source, nombre, email FROM leads ORDER BY created_at DESC LIMIT 20"
   ```

> **Cambios en la tabla:** cada fichero nuevo de `migrations/` se aplica con el comando del
> punto 3 **antes** de fusionar en `main`. Cloudflare despliega `main` solo y no aplica
> migraciones: si falta una columna, el formulario da error y el lead se pierde.

### Antispam (Cloudflare Turnstile)

El filtro está apagado mientras falte la clave pública o el secreto.

1. Cloudflare → **Turnstile → Add widget**, modo *Managed*, dominio `eraldia.com`.
2. Pega la clave pública en `TURNSTILE_SITE_KEY` (`src/consts.ts`).
3. Sube el secreto: `npx wrangler versions secret put TURNSTILE_SECRET`. No uses
   `wrangler secret put`: despliega al momento, y la última versión puede ser la de una rama.

### Campañas

Los formularios guardan en la columna `campana` los parámetros `utm_` de la dirección con la
que se abre la página del formulario. No usan cookies, así que si la persona cambia de página
antes de escribir se pierde la campaña. En Google Ads, sufijo de URL final:

```
utm_source=google&utm_medium=cpc&utm_campaign=cordoba-erp&utm_term={keyword}
```

> Aviso por email opcional: si quieres recibir un correo por cada lead, añade un envío con
> [MailChannels/Resend](https://developers.cloudflare.com/workers/) dentro de `src/pages/api/lead.ts`
> tras el `INSERT`. De momento los leads quedan guardados en D1 y se consultan con el comando de arriba.

## Paso 4 — Analítica (sin cookies, sin banner)

Cloudflare → **Web Analytics** (gratis, sin cookies, no requiere banner RGPD): crea el sitio, copia el snippet JS y pégalo en `src/layouts/BaseLayout.astro` antes de `</head>`. Alternativa de pago: Plausible (9 €/mes).

## Paso 5 — Checklist legal mínimo (España)

Antes de captar leads en serio:
- [ ] Poner `LEGAL_OWNER`, `LEGAL_NIF` y `LEGAL_ADDRESS` en Cloudflare → Worker `eraldia-web` → **Settings → Build →
      Build variables and secrets**: salen en `/aviso-legal/` y en `/privacidad/`. No van en el repositorio, que es
      público. Se leen al compilar: tras cambiarlas hay que volver a desplegar.
- [ ] Revisar los dos textos con quien lleve la parte legal.
- [ ] Borrar los leads con más de un año sin contacto, que es el plazo que promete la política.

## Alternativa: Hostinger

Si prefieres Hostinger (ya pagando hosting): compila en local con `npm run build` y sube la carpeta `dist/` por el File Manager o FTP a `public_html/`. Desventajas: no hay deploy automático desde GitHub y pagas por algo gratuito en Cloudflare. Solo tiene sentido si ya usas Hostinger para otra cosa.

## Desarrollo en local

```bash
npm install       # instalar dependencias
npm run dev       # servidor local con recarga en vivo (http://localhost:4321)
npm run build     # genera ./dist
npm run preview   # previsualizar el build local
```
