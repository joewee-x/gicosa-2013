import { Users } from 'lucide-react';
import EmptyState from '../components/common/EmptyState.jsx';
import InnerPageHero from '../components/common/InnerPageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import { INNER_PAGE_COPY } from '../data/innerPages.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

function ExecutivesPage() {
  const copy = INNER_PAGE_COPY.executives;

  useDocumentTitle(copy.documentTitle);

  return (
    <main>
      <InnerPageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />
      <section className="section-space bg-surface-header">
        <div className="site-container">
          <SectionHeading
            eyebrow="Leadership"
            title={copy.sectionTitle}
            description={copy.sectionDescription}
            dark
          />
          <div className="mt-10">
            <EmptyState
              icon={Users}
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

export default ExecutivesPage;
