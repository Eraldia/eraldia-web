// ==========================================================================
// Constantes globales del sitio — equivalente al [extra] de config.toml de Zola
// ==========================================================================

export const SITE_TITLE = 'Eraldia';
export const SITE_DESCRIPTION =
  'Consultoría tecnológica, transformación digital, inteligencia artificial y ciberseguridad. Eraldia te ayuda a modernizar sistemas, mejorar procesos y proteger tu negocio.';
export const TAGLINE = 'Lleva tu empresa al siguiente nivel con tecnología';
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
