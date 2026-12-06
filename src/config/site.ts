import type { Locale } from '../i18n/locales.ts';

export const SITE_CONFIG = {
  studioName: 'Arthmadeva Interactive',
  tagline: {
    en: 'Creating worlds. Inspiring journeys.',
    id: 'Menciptakan dunia. Menginspirasi perjalanan.',
  } satisfies Record<Locale, string>,
  description: {
    en: 'Independent Indonesian game and creative studio.',
    id: 'Studio game dan kreatif independen dari Indonesia.',
  } satisfies Record<Locale, string>,
  defaultLocale: 'en' as Locale,
  supportedLocales: ['en', 'id'] as const,
  features: {
    financialSupportEnabled: false,
    socialChannelsVerified: false,
    codexPublicEntriesEnabled: false,
    devlogPublicEntriesEnabled: false,
    mediaLibraryEnabled: false,
  },
  socialLinks: [] as Array<{ label: string; href: string }>,
} as const;
