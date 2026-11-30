// Projects shown in the Portfolio panel, grouped into Web and Design.
// Titles, kinds and summaries follow jeffreyko.com so the two sites agree;
// each "Case study" link opens that project's page there.

export type ProjectCategory = 'web' | 'design';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  category: ProjectCategory;
  kind: string; // what it is, and whether it shipped or is a concept
  summary: string; // the problem it solves, in one line
  image: string;
  links: ProjectLink[];
}

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'web', label: 'Web' },
  { id: 'design', label: 'Design' },
];

const caseStudy = (slug: string): ProjectLink => ({
  label: 'Case study',
  href: `https://www.jeffreyko.com/pj/${slug}`,
});

const IMG = '/assets/images/projects';

export const projects: Project[] = [
  // Web: designed and built
  {
    title: 'Katsu Seiba',
    category: 'web',
    kind: 'Japanese restaurant website',
    summary:
      'A restaurant site built around booking, not atmosphere for its own sake.',
    image: `${IMG}/katsu-seiba.jpg`,
    links: [
      { label: 'Live site', href: 'https://katsuseiba.vercel.app' },
      caseStudy('katsu-seiba'),
    ],
  },
  {
    title: 'Muscle Memory',
    category: 'web',
    kind: 'Workout website',
    summary:
      'A workout web app for when you can’t decide what to train: open it, pick a muscle group, follow the moves.',
    image: `${IMG}/muscle-memory.jpg`,
    links: [
      { label: 'Live site', href: 'https://musclememo.vercel.app' },
      caseStudy('muscle-memory'),
    ],
  },
  {
    title: 'Port Jeffrey',
    category: 'web',
    kind: '3D portfolio website',
    summary:
      'A Three.js island where every project is labelled in the scene — visitors know what they are looking at without opening a menu.',
    image: `${IMG}/port-jeffrey-island-2611.jpg`,
    links: [caseStudy('port-jeffrey')],
  },
  {
    title: 'Fruitea',
    category: 'web',
    kind: 'Fruit and veg info site',
    summary:
      'A produce reference that answers what something does to you and what to make with it, in one read.',
    image: `${IMG}/fruitea.jpg`,
    links: [
      { label: 'Live site', href: 'https://fruitea.vercel.app' },
      caseStudy('fruitea'),
    ],
  },

  // Design: app UX/UI in Figma
  {
    title: 'iDriver',
    category: 'design',
    kind: 'Delivery app · Redesign',
    summary:
      'Newspaper delivery, redesigned so drivers start a run in two steps — with the map, the list, and proof-of-delivery on the right stop.',
    image: `${IMG}/idriver.jpg`,
    links: [caseStudy('idriver')],
  },
  {
    title: 'Revo Fitness',
    category: 'design',
    kind: 'Gym app · Redesign',
    summary:
      'Redesigned the member app around what members do every visit: scan in, train, and use their perks.',
    image: `${IMG}/revo-fitness.jpg`,
    links: [caseStudy('revo-fitness')],
  },
  {
    title: 'Peter Parking',
    category: 'design',
    kind: 'Parking app · Concept',
    summary:
      'One app that pays every street-parking operator, so drivers stop installing a new parking app for every street.',
    image: `${IMG}/peter-parking.jpg`,
    links: [caseStudy('peter-parking')],
  },
  {
    title: 'Sigma',
    category: 'design',
    kind: 'Finance app · Concept',
    summary:
      'Most finance apps tell you what you spent. Sigma tells you what you can spend — before you spend it.',
    image: `${IMG}/sigma.jpg`,
    links: [caseStudy('sigma')],
  },
  {
    title: 'Rooted',
    category: 'design',
    kind: 'Habit app · Concept',
    summary:
      'A habit app that splits what you grow from what you uproot, with a plant metaphor instead of a streak counter.',
    image: `${IMG}/rooted.jpg`,
    links: [caseStudy('rooted')],
  },
];
