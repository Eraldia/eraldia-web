export const SERVICE_AREA_IDS = ['ciberseguridad', 'transformacion-digital', 'ia', 'strategy'] as const;

interface ServiceArea {
  title: string;
  description: string;
}

export const SERVICE_AREAS: Record<(typeof SERVICE_AREA_IDS)[number], ServiceArea> = {
  ciberseguridad: {
    title: 'Ciberseguridad',
    description: 'Protegemos tus datos y preparamos a tu empresa ante incidentes.',
  },
  'transformacion-digital': {
    title: 'Transformación digital',
    description: 'Simplificamos procesos y automatizamos tareas repetitivas.',
  },
  ia: {
    title: 'Inteligencia artificial',
    description: 'Aplicamos IA para analizar datos y tomar mejores decisiones.',
  },
  strategy: {
    title: 'Strategy',
    description: 'Decidimos contigo qué mantener, qué conectar y qué modernizar primero.',
  },
};
