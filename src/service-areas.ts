// Tres pilares y un eje: las tres primeras son los pilares y la última, la pieza que
// gira, es la estrategia de negocio que los une.
export const SERVICE_AREA_IDS = ['ciberseguridad', 'transformacion-digital', 'ia', 'strategy'] as const;

interface ServiceArea {
  title: string;
  description: string;
}

export const SERVICE_AREAS: Record<(typeof SERVICE_AREA_IDS)[number], ServiceArea> = {
  ciberseguridad: {
    title: 'Ciberseguridad',
    description: 'Buscamos las vulnerabilidades críticas, aseguramos tus sistemas y preparamos planes preventivos.',
  },
  'transformacion-digital': {
    title: 'Transformación digital',
    description: 'Clientes, marketing, e-commerce, supply chain, calidad, personas y finanzas con los mismos datos.',
  },
  ia: {
    title: 'Inteligencia artificial',
    description: 'Enjambres de agentes que preparan el trabajo y gobernanza para usarlos con control.',
  },
  strategy: {
    title: 'Strategy',
    description: 'La estrategia de tu negocio une los tres pilares: decide qué va primero, para qué y cómo lo medimos.',
  },
};
