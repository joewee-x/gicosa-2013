import { Newspaper } from 'lucide-react';
import EmptyState from '../components/common/EmptyState.jsx';
import InnerPageHero from '../components/common/InnerPageHero.jsx';
import PendingSearch from '../components/common/PendingSearch.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import { INNER_PAGE_COPY } from '../data/innerPages.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

function NewsPage() {
  const copy = INNER_PAGE_COPY.news;

  useDocumentTitle(copy.documentTitle);

  return (
    <main className="bg-brand-neutral">
      <InnerPageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />
      <section className="section-space bg-brand-neutral">
        <div className="site-container">
          <SectionHeading
            eyebrow="Updates"
            title={copy.sectionTitle}
            description={copy.sectionDescription}
          />
          <div className="mt-8">
            <PendingSearch
              id="news-search"
              label={copy.searchLabel}
              placeholder={copy.searchPlaceholder}
            />
          </div>
          <div className="mt-10">
            <EmptyState
              icon={Newspaper}
              title={copy.emptyTitle}
              description={copy.emptyDescription}
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default NewsPage;
