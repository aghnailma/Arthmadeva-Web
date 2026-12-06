import { DEFAULT_LOCALE, type Locale } from './locales.ts';

export function detectLocale(pathname: string, base: string = '/'): Locale {
  const normBase = base.replace(/\/?$/, '/');
  const withoutBase = pathname.startsWith(normBase) ? pathname.slice(normBase.length) : pathname.replace(/^\//, '');
  return withoutBase === 'id' || withoutBase.startsWith('id/') ? 'id' : DEFAULT_LOCALE;
}

export function localizedUrl(path: string = '', locale: Locale = DEFAULT_LOCALE, base: string = '/'): string {
  const normBase = base.replace(/\/?$/, '/');
  const cleanPath = path.replace(/^\/+/, '').replace(/^(?:en|id)\//, '');
  const prefix = locale === DEFAULT_LOCALE ? '' : `${locale}/`;
  const combined = `${normBase}${prefix}${cleanPath}`;
  return combined.endsWith('/') || /\.[a-z0-9]+$/i.test(combined) ? combined : `${combined}/`;
}

export function resolveEquivalentRoute(pathname: string, targetLocale: Locale, base: string = '/'): string {
  const normBase = base.replace(/\/?$/, '/');
  let rel = pathname.startsWith(normBase) ? pathname.slice(normBase.length) : pathname.replace(/^\//, '');
  rel = rel.replace(/^id(?:\/|$)/, '');
  return localizedUrl(rel, targetLocale, normBase);
}

export function formatLocaleDate(date: Date, locale: Locale = DEFAULT_LOCALE): string {
  return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
