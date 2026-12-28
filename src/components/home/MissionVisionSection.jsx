import { Target, Telescope } from 'lucide-react';
import { HOME_CONTENT } from '../../data/home.js';

function MissionVisionSection() {
  const icons = [Target, Telescope];

  return (
    <section className="section-space bg-brand-white">
      <div className="site-container grid gap-6 md:grid-cols-2">
        {HOME_CONTENT.mission.map((item, index) => {
          const Icon = icons[index];
          return (
            <article
              key={item.title}
              className={`rounded-2xl border p-8 md:p-12 ${
                index === 0
                  ? 'border-brand-light-green bg-brand-light-green'
                  : 'border-brand-pale-yellow bg-brand-pale-yellow'
              }`}
            >
              <Icon
                className={`h-7 w-7 ${
                  index === 0 ? 'text-brand-green' : 'text-brand-dark-green'
                }`}
                aria-hidden="true"
              />
              <h2 className="mt-5 text-2xl font-bold text-brand-text">{item.title}</h2>
              <p className="mt-4 type-body text-brand-muted">{item.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default MissionVisionSection;
