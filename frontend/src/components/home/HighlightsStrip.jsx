import { HOME_CONTENT } from '../../data/home.js';

function HighlightsStrip() {
  return (
    <section className="border-y border-brand-border bg-brand-white" aria-label="GICOSA highlights">
      <div className="site-container grid grid-cols-2 md:grid-cols-4">
        {HOME_CONTENT.highlights.map((item, index) => (
          <div
            key={item.label}
            className={`px-3 py-6 text-center md:px-6 ${
              index < 3 ? 'md:border-r md:border-brand-border' : ''
            } ${index < 2 ? 'border-b border-brand-border md:border-b-0' : ''}`}
          >
            <p className="text-2xl font-bold text-brand-green md:text-4xl">{item.value}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-brand-muted">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HighlightsStrip;
