import { orders, type Order } from '../data/products';

export default function SortDropdown({ value, onChange }: { value: Order | ''; onChange: (value: Order) => void }) {
  return <div className="sort"><select aria-label="Sort by" value={value} onChange={e => onChange(e.target.value as Order)}>
    <option value="" disabled hidden>Sort by</option>
    {orders.map(order => <option key={order}>{order}</option>)}
  </select></div>;
}
