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
    langSwitch: 'Ver en español',
    nav: {
      home: 'Home',
      experience: 'Experience',
      projects: 'Projects',
      notes: 'Notes',
    },
    home: {
      eyebrow: 'Software Engineering',
      ctaProjects: 'View projects',
      ctaExperience: 'My experience',
      cardRole: 'Role',
      cardLocation: 'Location',
      cardEmail: 'Email',
      cardPhone: 'Phone',
      strengthsTitle: 'Core strengths',
      projectsTitle: 'Featured projects',
      projectsAll: 'View all',
      experienceTitle: 'Experience',
      experienceAll: 'View full career',
      notesTitle: 'Latest notes',
      notesAll: 'View all',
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
      viewProject: 'View project',
      code: 'Code',
      role: 'Role',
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
    langSwitch: 'View in English',
    nav: {
      home: 'Inicio',
      experience: 'Experiencia',
      projects: 'Proyectos',
      notes: 'Notas',
    },
    home: {
      eyebrow: 'Ingeniería de Software',
      ctaProjects: 'Ver proyectos',
      ctaExperience: 'Mi experiencia',
      cardRole: 'Rol',
      cardLocation: 'Ubicación',
      cardEmail: 'Correo',
      cardPhone: 'Teléfono',
      strengthsTitle: 'Fortalezas',
      projectsTitle: 'Proyectos destacados',
      projectsAll: 'Ver todos',
      experienceTitle: 'Experiencia',
      experienceAll: 'Ver trayectoria completa',
      notesTitle: 'Últimas notas',
      notesAll: 'Ver todas',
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
      viewProject: 'Ver proyecto',
      code: 'Código',
      role: 'Rol',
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
