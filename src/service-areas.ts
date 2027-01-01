export const SERVICE_AREA_IDS = ['tecnologia', 'transformacion-digital', 'ia', 'ciberseguridad'] as const;

interface ServiceArea {
  title: string;
  description: string;
}

export const SERVICE_AREAS: Record<(typeof SERVICE_AREA_IDS)[number], ServiceArea> = {
  tecnologia: {
    title: 'Tecnología',
    description: 'Elegimos y conectamos las herramientas que necesita tu equipo.',
  },
  'transformacion-digital': {
    title: 'Transformación digital',
    description: 'Simplificamos procesos y automatizamos tareas repetitivas.',
  },
  ia: {
    title: 'Inteligencia artificial',
    description: 'Aplicamos IA para analizar datos y tomar mejores decisiones.',
  },
  ciberseguridad: {
    title: 'Ciberseguridad',
    description: 'Protegemos tus datos y preparamos a tu empresa ante incidentes.',
  },
};
