export type Edition = 'edition-01' | 'edition-02' | 'edition-03';
export type ScentFilter = 'all' | Edition;

type Section =
  | { id: string; title: string; action: 'navigation'; items: { title: string; href?: string }[] }
  | { id: string; title: string; action: 'filter'; items: { title: string; filter: ScentFilter }[] };

export const navigation: Section[] = [
  { id: 'doctrine', title: 'The Doctrine', action: 'navigation', items: [
    { title: 'The Third Sin', href: '#doctrine-third-sin' }, { title: 'The Consumption Cycle', href: '#doctrine-consumption-cycle' }, { title: 'Suffocation', href: '#doctrine-suffocation' },
  ] },
  { id: 'excess', title: 'The Excess', action: 'navigation', items: [
    { title: 'Visual Studies', href: '#visual-studies' }, { title: 'Consumption Archive', href: '#consumption-archive' }, { title: 'Experiments', href: '#experiments' },
  ] },
  { id: 'scents', title: 'The Scents', action: 'filter', items: [
    { title: 'All Fragrances', filter: 'all' },
    { title: 'Edition 01', filter: 'edition-01' },
    { title: 'Edition 02', filter: 'edition-02' },
    { title: 'Edition 03', filter: 'edition-03' },
  ] },
  { id: 'house', title: 'The House', action: 'navigation', items: [
    { title: 'The Manifesto', href: '#manifesto' }, { title: 'Contact' }, { title: 'Shipping & Returns' },
  ] },
];
