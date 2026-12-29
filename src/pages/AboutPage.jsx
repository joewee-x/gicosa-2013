import { BookOpen, Eye, Info } from 'lucide-react';
import CloudinaryImage from '../components/common/CloudinaryImage.jsx';
import InfoCard from '../components/common/InfoCard.jsx';
import InnerPageHero from '../components/common/InnerPageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import { INNER_PAGE_COPY } from '../data/innerPages.js';
import { IMAGES } from '../data/images.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

function AboutPage() {
  const copy = INNER_PAGE_COPY.about;
  const statements = [BookOpen, Eye];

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
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                eyebrow={copy.foundation.eyebrow}
                title={copy.foundation.title}
                description={copy.foundation.description}
              />
              <div className="mt-8 rounded-xl border-l-4 border-brand-yellow bg-brand-pale-yellow p-5">
                <p className="flex gap-3 text-sm leading-relaxed text-brand-text">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
                  {copy.foundation.notice}
                </p>
              </div>
            </div>
            <div className="grid aspect-4/3 place-items-center overflow-hidden rounded-2xl border border-brand-border bg-brand-neutral p-8 shadow-card md:p-12">
              <CloudinaryImage
                secureUrl={IMAGES.branding.emblem.secureUrl}
                alt={IMAGES.branding.emblem.alt}
                width={IMAGES.branding.emblem.width}
                height={IMAGES.branding.emblem.height}
                className="h-full w-full object-contain"
                fallback={
                  <div
                    role="img"
                    aria-label="Official GICOSA emblem unavailable"
                    className="grid h-full place-items-center bg-brand-light-green text-brand-green"
                  >
                    Emblem unavailable
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-brand-neutral">
        <div className="site-container">
          <SectionHeading
            eyebrow="Purpose"
            title="Mission and vision"
            description="These statements will be updated with the association’s approved wording."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {copy.statements.map((statement, index) => (
              <InfoCard
                key={statement.title}
                icon={statements[index]}
                title={statement.title}
                description={statement.description}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
