export interface ProjectEntry {
  slug: string;
  title: string;
  franchise: string;
  format: string;
  status: string;
  summary: string;
  accent: 'ember' | 'mystic';
  featured?: boolean;
}

export const PROJECTS: ProjectEntry[] = [
  {
    slug: 'projects/hota/',
    title: 'Heart of the Ashes',
    franchise: 'ARVENDH',
    format: 'Flagship Game',
    status: 'In active early development',
    summary: 'An action-adventure RPG set in the ARVENDH universe. Primary target: Windows, with Android planned subject to technical validation.',
    accent: 'ember',
    featured: true,
  },
  {
    slug: 'projects/first-flame/',
    title: 'Breath of the First Flame',
    franchise: 'ARVENDH',
    format: 'Animated Story',
    status: 'In early concept & worldbuilding',
    summary: 'An animated story exploring the mythic origins of the ARVENDH world.',
    accent: 'mystic',
  },
];
