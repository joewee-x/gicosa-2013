import { CircleDollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import InfoCard from '../components/common/InfoCard.jsx';
import InnerPageHero from '../components/common/InnerPageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import { INNER_PAGE_COPY } from '../data/innerPages.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

function DonatePage() {
  const copy = INNER_PAGE_COPY.donate;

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
            eyebrow="Contributions"
            title={copy.sectionTitle}
            description={copy.sectionDescription}
            centered
          />
          <div className="mx-auto mt-10 max-w-3xl">
            <InfoCard
              icon={CircleDollarSign}
              title={copy.noticeTitle}
              description={copy.noticeDescription}
            >
              <Link
                to="/contact"
                className="btn btn-primary mt-6 inline-flex focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
              >
                {copy.contactLabel}
              </Link>
            </InfoCard>
          </div>
        </div>
      </section>
    </main>
  );
}

export default DonatePage;
