import { useEffect, useState } from 'react';
import BrandLogo from './BrandLogo';
import FilterAccordion from './FilterAccordion';
import { navigation, type ScentFilter } from '../data/navigation';
import { products } from '../data/products';

type Props = { selected: ScentFilter; onSelect: (filter: ScentFilter) => void };

export default function FilterSidebar({ selected, onSelect }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [inStudies, setInStudies] = useState(false);
  useEffect(() => {
    const studies = document.getElementById('visual-studies');
    if (!studies) return;
    const observer = new IntersectionObserver(([entry]) => setInStudies(entry.isIntersecting), {
      rootMargin: '0px 0px -50% 0px',
    });
    observer.observe(studies);
    return () => observer.disconnect();
  }, []);

  return <aside><nav className="sidebar" aria-label="3S navigation">
    <BrandLogo />
    <h2>Filter by</h2>
    <button className="menuSwitch" aria-expanded={menuOpen} aria-controls="menu-items" onClick={() => setMenuOpen(!menuOpen)}>Filter by {menuOpen ? '−' : '+'}</button>
    <div className="menuItems" id="menu-items" data-open={menuOpen}>
    {navigation.map(section => <FilterAccordion key={section.id} title={section.title} initialOpen={section.id === 'doctrine'}>
      {section.action === 'filter'
        ? section.items.map(({ title, filter }) =>
          <button key={filter} aria-pressed={selected === filter}
            disabled={filter !== 'all' && !products.some(product => product.edition === filter)}
            onClick={() => {
              onSelect(filter);
              setMenuOpen(false);
              if (inStudies) window.location.hash = 'objects-of-desire';
            }}>{title}</button>)
        : section.items.map(({ title, href }) => href
          ? <a key={title} href={href} onClick={() => setMenuOpen(false)} aria-current={inStudies && href === '#visual-studies' ? 'location' : undefined}>{title}</a>
          : <button key={title} disabled>{title}</button>)}
    </FilterAccordion>)}
    </div>
  </nav></aside>;
}
