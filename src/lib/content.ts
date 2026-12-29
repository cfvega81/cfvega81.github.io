import type { Locale } from '../i18n';

export function splitContentId(id: string): { locale: Locale; slug: string } {
  const [first, ...rest] = id.split('/');
  return {
    locale: first === 'es' ? 'es' : 'en',
    slug: rest.join('/'),
  };
}

export function projectPath(slug: string, locale: Locale): string {
  return locale === 'es' ? `/es/proyectos/${slug}/` : `/projects/${slug}/`;
}

export function notePath(slug: string, locale: Locale): string {
  return locale === 'es' ? `/es/notas/${slug}/` : `/notes/${slug}/`;
}
