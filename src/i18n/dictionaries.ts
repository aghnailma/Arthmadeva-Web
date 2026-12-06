import type { Locale } from './locales.ts';

export interface UiDictionary {
  nav: {
    home: string;
    projects: string;
    universe: string;
    devlog: string;
    about: string;
    roadmap: string;
    media: string;
    community: string;
    support: string;
    privacy: string;
    menu: string;
    skipToContent: string;
  };
  actions: {
    exploreProjects: string;
    aboutStudio: string;
    viewProject: string;
    backToProjects: string;
    returnHome: string;
  };
  status: {
    pendingPublication: string;
    noPublicEntries: string;
    emptyMedia: string;
  };
  a11y: {
    mainNav: string;
    footerNav: string;
    languageSwitcher: string;
  };
}

export const DICTIONARIES: Record<Locale, UiDictionary> = {
  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      universe: 'Universe',
      devlog: 'Devlog',
      about: 'About',
      roadmap: 'Roadmap',
      media: 'Media',
      community: 'Community',
      support: 'Support',
      privacy: 'Privacy',
      menu: 'Menu',
      skipToContent: 'Skip to content',
    },
    actions: {
      exploreProjects: 'Explore Projects',
      aboutStudio: 'About the Studio',
      viewProject: 'View project',
      backToProjects: 'Back to Projects',
      returnHome: 'Return Home',
    },
    status: {
      pendingPublication: 'Pending Publication',
      noPublicEntries: 'No public entries yet.',
      emptyMedia: 'Official media will be added when available.',
    },
    a11y: {
      mainNav: 'Main navigation',
      footerNav: 'Footer navigation',
      languageSwitcher: 'Language selection',
    },
  },
  id: {
    nav: {
      home: 'Beranda',
      projects: 'Proyek',
      universe: 'Semesta',
      devlog: 'Devlog',
      about: 'Tentang',
      roadmap: 'Peta Jalan',
      media: 'Media',
      community: 'Komunitas',
      support: 'Dukungan',
      privacy: 'Privasi',
      menu: 'Menu',
      skipToContent: 'Lewati ke konten',
    },
    actions: {
      exploreProjects: 'Jelajahi Proyek',
      aboutStudio: 'Tentang Studio',
      viewProject: 'Lihat proyek',
      backToProjects: 'Kembali ke Proyek',
      returnHome: 'Kembali ke Beranda',
    },
    status: {
      pendingPublication: 'Menunggu Publikasi',
      noPublicEntries: 'Belum ada entri publik.',
      emptyMedia: 'Media resmi akan ditambahkan jika tersedia.',
    },
    a11y: {
      mainNav: 'Navigasi utama',
      footerNav: 'Navigasi footer',
      languageSwitcher: 'Pilihan bahasa',
    },
  },
};

export function getDictionary(locale: Locale): UiDictionary {
  return DICTIONARIES[locale];
}
