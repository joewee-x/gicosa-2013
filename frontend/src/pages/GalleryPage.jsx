import { Image } from 'lucide-react';
import EmptyState from '../components/common/EmptyState.jsx';
import InnerPageHero from '../components/common/InnerPageHero.jsx';
import PendingSearch from '../components/common/PendingSearch.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import { INNER_PAGE_COPY } from '../data/innerPages.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

function GalleryPage() {
  const copy = INNER_PAGE_COPY.gallery;

  useDocumentTitle(copy.documentTitle);

  return (
    <main className="bg-surface-dark">
      <InnerPageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />
      <section className="section-space bg-surface-dark">
        <div className="site-container">
          <SectionHeading
            eyebrow="Archive"
            title={copy.sectionTitle}
            description={copy.sectionDescription}
            dark
          />
          <div className="mt-8">
            <PendingSearch
              id="gallery-search"
              label="Search gallery"
              placeholder="Albums and media are not yet available"
              dark
            />
          </div>
          <div className="mt-6 flex flex-wrap gap-3" role="group" aria-label="Gallery categories">
            {copy.categories.map((category, index) => (
              <button
                key={category}
                type="button"
                disabled
                aria-pressed={index === 0}
                className={`min-h-11 rounded-full border px-5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70 ${
                  index === 0
                    ? 'border-brand-yellow bg-brand-yellow text-brand-black'
                    : 'border-white/20 bg-white/5 text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-white/70">
            Categories will be enabled when approved media is available.
          </p>
          <div className="mt-8">
            <EmptyState
              icon={Image}
              title={copy.emptyTitle}
              description={copy.emptyDescription}
              dark
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default GalleryPage;
