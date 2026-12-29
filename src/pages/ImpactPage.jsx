import { Handshake } from 'lucide-react';
import EmptyState from '../components/common/EmptyState.jsx';
import InnerPageHero from '../components/common/InnerPageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import { INNER_PAGE_COPY } from '../data/innerPages.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

function ImpactPage() {
  const copy = INNER_PAGE_COPY.impact;

  useDocumentTitle(copy.documentTitle);

  return (
    <main className="bg-brand-neutral">
      <InnerPageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />
      <section className="section-space bg-brand-white">
        <div className="site-container">
          <SectionHeading
            eyebrow="Verified information"
            title={copy.sectionTitle}
            description={copy.sectionDescription}
          />
          <div className="mt-10">
            <EmptyState
              icon={Handshake}
              title={copy.emptyTitle}
              description={copy.emptyDescription}
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default ImpactPage;
