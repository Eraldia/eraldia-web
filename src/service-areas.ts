export const SERVICE_AREA_IDS = ['tecnologia', 'transformacion-digital', 'ia', 'ciberseguridad'] as const;

interface ServiceArea {
  title: string;
  summary: string;
  description: string;
  entry: { slug: string; title: string; description: string };
}

export const SERVICE_AREAS: Record<(typeof SERVICE_AREA_IDS)[number], ServiceArea> = {
  tecnologia: {
    title: 'Tecnología',
    summary: 'Selección de sistemas e integraciones',
    description: 'Elige e integra las herramientas que tu empresa necesita para crecer.',
    entry: {
      slug: 'consultoria-tecnologica',
      title: 'Revisión de sistemas',
      description: 'Un mapa de herramientas, costes e integraciones.',
    },
  },
  'transformacion-digital': {
    title: 'Transformación digital',
    summary: 'Procesos, digitalización y automatización',
    description: 'Simplifica procesos y reduce el trabajo manual de tu equipo.',
    entry: {
      slug: 'transformacion-digital',
      title: 'Diagnóstico de procesos',
      description: 'Qué simplificar y qué mejora probar primero.',
    },
  },
  ia: {
    title: 'Inteligencia artificial',
    summary: 'Estrategia, pilotos y adopción',
    description: 'Prioriza dónde aporta valor la IA y ponla a trabajar con datos, procesos y reglas claras.',
    entry: {
      slug: 'sistema-operativo-ia',
      title: 'Hoja de ruta de IA',
      description: 'Casos de uso priorizados y reglas de adopción.',
    },
  },
  ciberseguridad: {
    title: 'Ciberseguridad',
    summary: 'Accesos, datos y recuperación',
    description: 'Protege los accesos y la información de tu empresa y mejora tu capacidad de recuperación.',
    entry: {
      slug: 'ciberseguridad',
      title: 'Revisión de riesgos',
      description: 'Medidas priorizadas para proteger tu actividad.',
    },
  },
};
