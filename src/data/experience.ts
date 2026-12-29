export type Role = {
  company: string;
  title: string;
  start: string;
  end: string;
  location?: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    company: 'Empresa ejemplo',
    title: 'Senior Software Engineer',
    start: '2023',
    end: 'Actualidad',
    location: 'Remoto',
    summary:
      'Liderazgo técnico de una plataforma interna usada por múltiples equipos, desde el diseño hasta la operación en producción.',
    highlights: [
      'Diseñé la nueva arquitectura de servicios, reduciendo el tiempo de entrega de features de semanas a días.',
      'Acompañé a tres desarrolladores junior en sus primeros aportes a producción.',
      'Automaticé el pipeline de release, bajando los incidentes post-despliegue.',
    ],
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
  },
  {
    company: 'Empresa ejemplo anterior',
    title: 'Software Engineer',
    start: '2020',
    end: '2023',
    summary:
      'Desarrollo full-stack de aplicaciones web para clientes, con foco en UX y performance.',
    highlights: [
      'Implementé un sistema de facturación recurrente que procesa miles de transacciones mensuales.',
      'Mejoré el tiempo de carga inicial de la aplicación un 40% con code splitting y caché.',
    ],
    stack: ['React', 'JavaScript', 'REST APIs', 'PostgreSQL'],
  },
];
