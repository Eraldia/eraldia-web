// Base del despliegue: '/' en producción (eraldia.com). Se puede cambiar con
// ASTRO_BASE (ver astro.config.mjs).
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefija una ruta interna absoluta con la base del despliegue. */
export const url = (path: string): string => `${BASE}${path}`;
