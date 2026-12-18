import { nav } from '../../content/site';

/** Newspaper section front: a thick rule, the section's colour tab and name, and an optional italic dek. */
export function SectionHead({ id, dek }: { id: string; dek?: string }) {
  const item = nav.find((n) => n.id === id);
  return (
    <div className="sec-head">
      <p className="sec-head__tab">
        <span className="sec-head__swatch" aria-hidden="true" />
        {item?.label}
      </p>
      {dek && <p className="sec-head__dek hidden sm:block">{dek}</p>}
    </div>
  );
}
