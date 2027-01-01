import { Users } from 'lucide-react';
import EmptyState from '../components/common/EmptyState.jsx';
import InnerPageHero from '../components/common/InnerPageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import { INNER_PAGE_COPY } from '../data/innerPages.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';
import { getPublicExecutives } from '../utils/executiveHelpers.js';
import ProfileAvatar from '../components/common/ProfileAvatar.jsx';

function initialsFor(name) {
  return String(name || '').split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
}

function ExecutivesPage() {
  const copy = INNER_PAGE_COPY.executives;
  const { executiveAppointments, adminMembers, adminUsers } = useMemberProfile();
  const executives = getPublicExecutives(executiveAppointments, adminMembers, adminUsers);
  const president = executives.find((executive) => executive.position === 'President');
  const otherExecutives = executives.filter((executive) => executive.id !== president?.id);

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
            title="Meet Our Executives"
            description="Meet the team serving GICOSA Set 013 and helping strengthen our alumni community."
            dark
          />
          {executives.length === 0 ? (
            <div className="mt-10">
              <EmptyState
                icon={Users}
                title="No published executive profiles"
                description="Current leadership profiles will appear here when a Super Admin publishes them."
                dark
              />
            </div>
          ) : (
            <div className="mt-10 space-y-8">
              {president?.message && (
                <article className="grid gap-6 rounded-3xl border border-brand-yellow/30 bg-white p-5 md:grid-cols-[240px_1fr] md:p-7">
                  <div className="flex min-h-56 items-center justify-center overflow-hidden rounded-2xl bg-brand-light-green">
                    <ProfileAvatar
                      name={president.fullName}
                      photoPreview={president.photoPreview}
                      size="lg"
                      className="h-40 w-40 max-h-72"
                      alt={`${president.fullName}, ${president.position}`}
                    />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-yellow">President&apos;s message</p>
                    <blockquote className="mt-4 text-xl font-bold leading-relaxed text-brand-text">“{president.message}”</blockquote>
                    <p className="mt-5 font-bold text-brand-green">{president.fullName}</p>
                    <p className="text-sm text-brand-muted">{president.position}</p>
                  </div>
                </article>
              )}

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {[...otherExecutives, ...(president && !president.message ? [president] : [])].map((executive) => (
                  <article key={executive.id} className="overflow-hidden rounded-3xl border border-white/10 bg-white text-brand-text shadow-card">
                    <div className="flex h-52 items-center justify-center overflow-hidden bg-brand-light-green">
                      <ProfileAvatar
                        name={executive.fullName}
                        photoPreview={executive.photoPreview}
                        size="lg"
                        className="h-40 w-40"
                        alt={`${executive.fullName}, ${executive.position}`}
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-green">{executive.position}</p>
                      <h3 className="mt-2 text-xl font-bold">{executive.fullName}</h3>
                      {executive.occupation && <p className="mt-1 text-sm text-brand-muted">{executive.occupation}</p>}
                      {executive.biography && <p className="mt-4 text-sm leading-relaxed text-brand-muted">{executive.biography}</p>}
                      {executive.message && <p className="mt-4 border-l-4 border-brand-yellow pl-3 text-sm italic leading-relaxed text-brand-text">“{executive.message}”</p>}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default ExecutivesPage;
