import { useEffect, useState } from 'react';
import BrandLogo from './BrandLogo';
import FilterAccordion from './FilterAccordion';
import { navigation, type ScentFilter } from '../data/navigation';
import { products } from '../data/products';

type Props = { selected: ScentFilter; onSelect: (filter: ScentFilter) => void };

export default function FilterSidebar({ selected, onSelect }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('doctrine-third-sin');
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('.catalog, #visual-studies, #consumption-archive, #experiments, #manifesto, [id^="doctrine-"]'));
    function update() {
      const current = targets.filter(node => node.getBoundingClientRect().top <= innerHeight * .35).pop();
      setActive(current?.id ?? 'doctrine-third-sin');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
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
              if (active !== 'objects-of-desire') window.location.hash = 'objects-of-desire';
            }}>{title}</button>)
        : section.items.map(({ title, href }) => href
          ? <a key={title} href={href} onClick={() => setMenuOpen(false)} aria-current={href === '#' + active ? 'location' : undefined}>{title}</a>
          : <button key={title} disabled>{title}</button>)}
    </FilterAccordion>)}
    </div>
  </nav></aside>;
}
