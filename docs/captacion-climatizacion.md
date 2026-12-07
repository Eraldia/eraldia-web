# Captación — empresas de climatización y aire acondicionado (norte de España)

> Material interno de prospección. Campaña ligada a la ola de calor de verano 2026.
> Landing de apoyo: **/ia-para-climatizacion/** (caso práctico "del aviso de WhatsApp a la factura").

## Ángulo

Con la ola de calor, los instaladores de aire acondicionado se saturan: entran
más avisos de los que pueden atender, los presupuestos salen tarde y la
facturación se acumula. Es el momento en que más duele el cuello de botella
administrativo y más se nota automatizar la **agenda de avisos**, los
**presupuestos** y las **facturas**. En temporada alta gana quien antes contesta
y antes presupuesta.

## Prospectos (a verificar contacto antes de enviar)

Lista de partida obtenida por búsqueda pública. **Antes de escribir**, verificar
web/email actual y un dato concreto del negocio para personalizar el primer
párrafo (no enviar genérico).

### Bizkaia / Bilbao
- **Climaventia** — climaventia.es — Bilbao y Vizcaya, climatización/ventilación/aerotermia.
- **Clima Norte** — climanorte.com — +50 años, Bizkaia y zona norte (Cantabria a Navarra).
- **Aidesegi** — aidesegi.com — desde 2005, ingeniería propia. Tel. 944 41 28 18.
- **MasterClim** — masterclim.es — +10 años, climatización y fontanería en Bilbao.
- **Klima Fadura** — klimafadura.com — Getxo / comarca de Bilbao.

### Gipuzkoa / Donostia
- **Girolan** — girolan.net — +35 años, climatización industrial y doméstica. Tel. 943 45 19 96.
- **Klimagas** — klimagas.es — +20 años, Donostia, Irún y Gipuzkoa.
- **Climatec Bidasoa** — climatecbidasoa.com — Irún, Hondarribia, Donostia, frontera.

### Cantabria
- **Airsan** — Santander, +20 años, soluciones integrales de climatización.
- **Proclima (Acondicionamiento de Aire Proclima)** — Santander.

### Navarra
- **Izurzu Clima** — izurzuclima.com — Pamplona/Navarra. Tel. 948 15 21 36.
- **Complet Clima** — completclima.com — Pamplona, +10 años, hogar y negocio.
- **Navarra de Climatización S.L.** — instalador Hitachi, Barañáin y alrededores.

> Nota: descartar de la lista a quien ya tenga un sistema de gestión potente o
> sea demasiado grande (industrial puro). El encaje ideal es la pyme de 3–50
> personas con avisos por teléfono/WhatsApp y presupuestos a mano.

## Email de prospección (plantilla)

**Asunto:** Con esta ola de calor, ¿se os escapan avisos y presupuestos?

---

Hola [nombre]:

Os escribo porque con la ola de calor de estos días imagino que en [empresa]
estáis a tope: entran más avisos de los que se pueden atender, los presupuestos
se acumulan y la facturación queda para "cuando se pueda".

Soy Gorka, de Eraldia (Bilbao). Ayudo a pymes a quitarse de encima ese papeleo
con automatización e IA, con proyectos pequeños, de precio cerrado y sin humo.
Para una empresa de climatización lo más útil suele ser:

- Que **ningún aviso** de WhatsApp o web se quede sin contestar ni agendar.
- Sacar **presupuestos en una hora** en lugar de en tres días (en verano, contesta
  primero = cierras el trabajo).
- Generar las **facturas** a partir del presupuesto aceptado, sin picarlas a mano.

Lo he resumido en un caso práctico, paso a paso, aquí:
https://eraldia.com/ia-para-climatizacion/

Si te encaja, te invito a una llamada de 30 minutos, gratis y sin compromiso:
te digo sin rodeos si esto te ahorra tiempo este verano y cuánto costaría. Y si
no lo veo claro, también te lo digo.

Un saludo,
Gorka Alapont — Eraldia
Pon tu pyme al día con la IA
hola@eraldia.com

---

## Envío automático al desplegar a Cloudflare

> **Retirado en diciembre de 2026.** El deploy ya no envía correos (se quitó el
> hook `postdeploy` de `package.json`) y la prospección en frío está en pausa:
> la LSSI exige consentimiento previo y las pymes ya no son el público objetivo.
> Lo que sigue queda como referencia histórica.

El envío estaba enganchado al deploy mediante el hook `postdeploy` de
`package.json`. Al ejecutar `npm run deploy` (build + `wrangler deploy`), después
se ejecuta `node tools/send-outreach.mjs --send`.

Tres salvaguardas para que un deploy normal **nunca** mande spam:

1. **Clave:** toma `RESEND_API_KEY` del entorno o de `.dev.vars` (el mismo
   fichero que usa wrangler). Sin clave, no envía.
2. **Verificación:** solo manda a filas con `verified=yes` en
   `tools/outreach-climatizacion.csv`. Por defecto están todas en `no`, así que
   hasta que no edites el CSV no sale ningún correo.
3. **Idempotencia:** cada dirección enviada se anota en `tools/.outreach-sent.json`
   (ignorado por git). En sucesivos deploys se salta a quien ya recibió el correo,
   así que nadie recibe la campaña dos veces.

### Para lanzar la campaña

1. Verifica el correo real de cada empresa y ponlo en el CSV con `verified=yes`.
2. Asegúrate de que `RESEND_API_KEY` está en `.dev.vars` y de que `eraldia.com`
   está verificado en Resend (el remitente es `hola@eraldia.com`).
3. Previsualiza: `npm run outreach:preview` (dry run, no envía).
4. Prueba a ti mismo: `node tools/send-outreach.mjs --send --to=alapontgorka@gmail.com`.
5. Despliega: `npm run deploy` → al terminar, se envían los pendientes.

> Para resetear y reenviar a alguien, borra su entrada de `tools/.outreach-sent.json`.

### Notas de uso

- **Personalizar siempre** el primer párrafo con un detalle real (zona, años,
  marca con la que trabajan). El envío genérico no funciona.
- Cumplir RGPD/LSSI: enviar solo a contacto profesional con interés legítimo,
  identificarse e incluir forma de baja. Mejor por su formulario/correo público
  de empresa que por direcciones personales.
- No prometer porcentajes de ahorro concretos (no hay caso real publicado aún).
- Seguimiento: un único recordatorio a los 4–5 días si no hay respuesta. No insistir más.
