// ==========================================================================
// Constantes globales del sitio — equivalente al [extra] de config.toml de Zola
// ==========================================================================

export const SITE_TITLE = 'Eraldia';
export const SITE_DESCRIPTION =
  'Consultoría tecnológica en ciberseguridad, transformación digital e inteligencia artificial, con la estrategia de tu negocio como eje. Auditorías, CRM/ERP, e-commerce y agentes de IA.';
export const TAGLINE = 'Tecnología que impulsa tu empresa';
export const AUTHOR = 'Gorka Alapont';

// Correo público del dominio (Proton): footer, formulario, NAP.
export const CONTACT_EMAIL = 'hola@eraldia.com';

// Destinatario interno de los avisos de leads que envía /api/lead (puede ser
// distinto del email público de arriba).
export const LEAD_NOTIFY_TO = 'gorka@eraldia.com';

// Remitente de los avisos de leads (formulario de contacto y diagnóstico exprés).
// Debe ser una dirección de un dominio verificado en Resend; mientras eraldia.com
// no esté verificado, usar el remitente de pruebas 'onboarding@resend.dev'.
export const LEAD_NOTIFY_FROM = 'Eraldia <hola@eraldia.com>';

export const LINKEDIN_URL = '';

// Perfil de Twitter/X (handle y URL): Twitter Cards y sameAs del schema.
export const TWITTER_HANDLE = '@alapontg';
export const TWITTER_URL = 'https://twitter.com/alapontg';

// Titular de la web, para el aviso legal y la política de privacidad.
// Son datos personales y este repositorio es público: no escribirlos aquí. Se leen al
// compilar de las variables de Cloudflare (ver docs/PUBLICACION.md).
export const LEGAL_OWNER = import.meta.env.LEGAL_OWNER ?? '[PENDIENTE: titular]';
export const LEGAL_NIF = import.meta.env.LEGAL_NIF ?? '[PENDIENTE: NIF]';
export const LEGAL_ADDRESS = import.meta.env.LEGAL_ADDRESS ?? '[PENDIENTE: domicilio]';

// Clave pública del widget antispam (Cloudflare Turnstile). Vacía, el filtro está apagado.
// El secreto va aparte: npx wrangler versions secret put TURNSTILE_SECRET
export const TURNSTILE_SITE_KEY = '';
