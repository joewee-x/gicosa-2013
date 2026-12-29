import { Mail, MapPin, Phone } from 'lucide-react';
import InfoCard from '../components/common/InfoCard.jsx';
import InnerPageHero from '../components/common/InnerPageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import { INNER_PAGE_COPY } from '../data/innerPages.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

const CONTACT_ICONS = {
  email: Mail,
  phone: Phone,
  location: MapPin,
};

function ContactPage() {
  const copy = INNER_PAGE_COPY.contact;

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
            eyebrow="Contact channels"
            title={copy.sectionTitle}
            description={copy.sectionDescription}
            centered
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {copy.details.map((detail) => {
              const Icon = CONTACT_ICONS[detail.icon];
              return (
                <InfoCard
                  key={detail.title}
                  icon={Icon}
                  title={detail.title}
                  description={detail.description}
                />
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

export default ContactPage;
