import BrandLogo from './BrandLogo';
import FilterAccordion from './FilterAccordion';
import { categories, prices, type Category } from '../data/products';

type Props = {
  category: Category;
  price: number;
  onCategory: (category: Category) => void;
  onPrice: (price: number) => void;
};

export default function FilterSidebar({ category, price, onCategory, onPrice }: Props) {
  return <aside><div className="sidebar">
    <BrandLogo />
    <h2>Filter by</h2>
    <FilterAccordion title="Category" initialOpen>
      {categories.map(item => <button key={item} aria-pressed={category === item} onClick={() => onCategory(item)}>{item}</button>)}
    </FilterAccordion>
    <FilterAccordion title="Price">
      {prices.map(({ label }, i) => <button key={label} aria-pressed={price === i} onClick={() => onPrice(i)}>{label}</button>)}
    </FilterAccordion>
  </div></aside>;
}
