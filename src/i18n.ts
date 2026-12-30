export type Locale = 'en' | 'es';

export const defaultLocale: Locale = 'en';
export const locales: Locale[] = ['en', 'es'];

export type RouteKey = 'home' | 'experience' | 'projects' | 'notes';

export const routes: Record<Locale, Record<RouteKey, string>> = {
  en: {
    home: '/',
    experience: '/experience/',
    projects: '/projects/',
    notes: '/notes/',
  },
  es: {
    home: '/es/',
    experience: '/es/experiencia/',
    projects: '/es/proyectos/',
    notes: '/es/notas/',
  },
};

export const ui = {
  en: {
    skip: 'Skip to content',
    navAria: 'Main navigation',
    themeToggle: 'Toggle theme',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    langSwitch: 'Ver en español',
    githubLabel: 'GitHub profile',
    linkedinLabel: 'LinkedIn profile',
    nav: {
      home: 'Home',
      experience: 'Experience',
      projects: 'Projects',
      notes: 'Notes',
    },
    home: {
      exploreWork: 'Explore my work',
      viewExperience: 'Experience',
      downloadCv: 'Download CV',
      identityLabel: 'Software Engineering',
      identityCaption: 'Engineer · Architect',
      strengthsEyebrow: 'Core Strengths',
      yearsNumber: '20+',
      yearsLabel: 'Years of experience',
      leadershipNote: 'Experience leading teams of up to 20 people',
      projectsEyebrow: 'Featured Projects',
      projectsTitle: 'Enterprise Solutions',
      projectsAll: 'All projects',
      viewProject: 'View project',
      diagramLabel: 'Conceptual architecture diagram',
      diagramFrontend: 'Frontend',
      diagramApplication: 'Application',
      diagramIntegration: 'Integration',
      moreProjects: 'More projects',
      techEyebrow: 'Technology Stack',
      techTitle: 'Architecture · Development · Integration',
      techNote: 'Angular and Next.js: working knowledge.',
      contactEyebrow: 'Contact',
      contactTitle: "Let's connect.",
      contactBody: 'Reach out by email or connect on GitHub.',
      contactEmailLabel: 'Send an email',
      contactLocationLabel: 'Location',
      experienceEyebrow: 'Recent Experience',
      experienceAll: 'Full career',
      concurrentNote: 'Both roles run in parallel.',
      notesEyebrow: 'Latest Notes',
      notesAll: 'All notes',
      notesEmpty: 'No notes published yet.',
    },
    experience: {
      title: 'Professional experience',
      lead: 'Over 20 years building and modernizing enterprise software across financial services, transportation, healthcare and service industries.',
      currentTitle: 'Professional experience',
      earlierTitle: 'Earlier professional experience',
      skillsTitle: 'Technical skills',
      educationTitle: 'Education',
      additionalTitle: 'Additional skills',
      additionalTech: 'Additional technologies',
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Selected work',
      lead: 'A selection of projects with the context, technical decisions and outcome.',
      back: 'All projects',
      role: 'Role',
      aiAssisted: 'AI-assisted',
      viewProject: 'View project',
      code: 'Code',
      stack: 'Stack',
      empty: 'No projects published yet.',
    },
    notes: {
      eyebrow: 'Notes',
      title: 'Notes and learnings',
      lead: 'Short writings about technical decisions, patterns and things I learned along the way.',
      back: 'All notes',
      empty: 'No notes published yet.',
    },
    notFound: {
      eyebrow: '404',
      title: "I couldn't find that page",
      lead: 'The link may have changed or the page no longer exists.',
      back: 'Back to home',
    },
  },
  es: {
    skip: 'Saltar al contenido',
    navAria: 'Navegación principal',
    themeToggle: 'Cambiar tema',
    themeToLight: 'Cambiar a tema claro',
    themeToDark: 'Cambiar a tema oscuro',
    langSwitch: 'View in English',
    githubLabel: 'Perfil de GitHub',
    linkedinLabel: 'Perfil de LinkedIn',
    nav: {
      home: 'Inicio',
      experience: 'Experiencia',
      projects: 'Proyectos',
      notes: 'Notas',
    },
    home: {
      exploreWork: 'Ver mi trabajo',
      viewExperience: 'Experiencia',
      downloadCv: 'Descargar CV',
      identityLabel: 'Ingeniería de Software',
      identityCaption: 'Ingeniero · Arquitecto',
      strengthsEyebrow: 'Fortalezas',
      yearsNumber: '20+',
      yearsLabel: 'Años de experiencia',
      leadershipNote: 'Experiencia liderando equipos de hasta 20 personas',
      projectsEyebrow: 'Proyectos destacados',
      projectsTitle: 'Soluciones empresariales',
      projectsAll: 'Todos los proyectos',
      viewProject: 'Ver proyecto',
      diagramLabel: 'Diagrama conceptual de arquitectura',
      diagramFrontend: 'Frontend',
      diagramApplication: 'Aplicación',
      diagramIntegration: 'Integración',
      moreProjects: 'Más proyectos',
      techEyebrow: 'Tecnologías',
      techTitle: 'Arquitectura · Desarrollo · Integración',
      techNote: 'Angular y Next.js: conocimientos.',
      contactEyebrow: 'Contacto',
      contactTitle: 'Estemos en contacto.',
      contactBody: 'Escribime por correo o conectemos en GitHub.',
      contactEmailLabel: 'Enviar un correo',
      contactLocationLabel: 'Ubicación',
      experienceEyebrow: 'Experiencia reciente',
      experienceAll: 'Trayectoria completa',
      concurrentNote: 'Ambos roles se desarrollan en paralelo.',
      notesEyebrow: 'Últimas notas',
      notesAll: 'Todas las notas',
      notesEmpty: 'Todavía no hay notas publicadas.',
    },
    experience: {
      title: 'Experiencia profesional',
      lead: 'Más de 20 años construyendo y modernizando software empresarial en los sectores financiero, transporte, salud y servicios.',
      currentTitle: 'Experiencia profesional',
      earlierTitle: 'Experiencia profesional anterior',
      skillsTitle: 'Competencias técnicas',
      educationTitle: 'Formación académica',
      additionalTitle: 'Competencias complementarias',
      additionalTech: 'Tecnologías adicionales',
    },
    projects: {
      eyebrow: 'Proyectos',
      title: 'Trabajo seleccionado',
      lead: 'Una selección de proyectos con el contexto, las decisiones técnicas y el resultado.',
      back: 'Todos los proyectos',
      role: 'Rol',
      aiAssisted: 'Asistido por IA',
      viewProject: 'Ver proyecto',
      code: 'Código',
      stack: 'Stack',
      empty: 'Todavía no hay proyectos publicados.',
    },
    notes: {
      eyebrow: 'Notas',
      title: 'Notas y aprendizajes',
      lead: 'Escritos cortos sobre decisiones técnicas, patrones y cosas que aprendí en el camino.',
      back: 'Todas las notas',
      empty: 'Todavía no hay notas publicadas.',
    },
    notFound: {
      eyebrow: '404',
      title: 'No encontré esa página',
      lead: 'Puede que el enlace haya cambiado o que la página ya no exista.',
      back: 'Volver al inicio',
    },
  },
};

export function getLocaleFromPath(pathname: string): Locale {
  return pathname === '/es' || pathname.startsWith('/es/') ? 'es' : 'en';
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'es' : 'en';
}

export function switchLocalePath(pathname: string): string {
  const clean = pathname.endsWith('/') ? pathname : `${pathname}/`;

  if (clean === '/') return routes.es.home;
  if (clean.startsWith('/es/')) {
    const rest = clean.slice('/es/'.length);
    if (rest === '') return routes.en.home;
    if (rest.startsWith('experiencia/')) {
      return `${routes.en.experience}${rest.slice('experiencia/'.length)}`;
    }
    if (rest.startsWith('proyectos/')) {
      return `${routes.en.projects}${rest.slice('proyectos/'.length)}`;
    }
    if (rest.startsWith('notas/')) {
      return `${routes.en.notes}${rest.slice('notas/'.length)}`;
    }
    return `/${rest}`;
  }

  if (clean.startsWith('/experience/')) {
    return `${routes.es.experience}${clean.slice('/experience/'.length)}`;
  }
  if (clean.startsWith('/projects/')) {
    return `${routes.es.projects}${clean.slice('/projects/'.length)}`;
  }
  if (clean.startsWith('/notes/')) {
    return `${routes.es.notes}${clean.slice('/notes/'.length)}`;
  }
  return `/es${clean}`;
}

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'es' ? 'es-MX' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
