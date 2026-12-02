import BrandLogo from './BrandLogo';
import FilterAccordion from './FilterAccordion';
import { navigation, type ScentFilter } from '../data/navigation';
import { products } from '../data/products';

type Props = { selected: ScentFilter; onSelect: (filter: ScentFilter) => void };

export default function FilterSidebar({ selected, onSelect }: Props) {
  return <aside><nav className="sidebar" aria-label="3S navigation">
    <BrandLogo />
    <h2>Filter by</h2>
    {navigation.map(section => <FilterAccordion key={section.id} title={section.title} initialOpen={section.id === 'doctrine'}>
      {section.action === 'filter'
        ? section.items.map(({ title, filter }) =>
          <button key={filter} aria-pressed={selected === filter}
            disabled={filter !== 'all' && !products.some(product => product.edition === filter)}
            onClick={() => onSelect(filter)}>{title}</button>)
        : section.items.map(({ title, href }) => href
          ? <a key={title} href={href}>{title}</a>
          : <button key={title} disabled>{title}</button>)}
    </FilterAccordion>)}
  </nav></aside>;
}
