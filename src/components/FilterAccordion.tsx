import { useId, useState, type ReactNode } from 'react';

export default function FilterAccordion({ title, initialOpen = false, children }: {
  title: string; initialOpen?: boolean; children: ReactNode;
}) {
  const id = useId();
  const [open, setOpen] = useState(initialOpen);
  return <section className="accordion">
    <h3><button className="toggle" aria-controls={id} aria-expanded={open} onClick={() => setOpen(!open)}>
      {title}<span aria-hidden="true">{open ? '−' : '+'}</span>
    </button></h3>
    <div id={id} className="reveal" inert={!open} data-open={open}>
      <div><div className="options">{children}</div></div>
    </div>
  </section>;
}
