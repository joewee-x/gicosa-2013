import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  FlaskConical,
  Info,
  Megaphone,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';
import { AnnouncementPriorityBadge } from '../components/common/ContentBadges.jsx';
import { ANNOUNCEMENT_PRIORITIES } from '../data/announcements.js';
import {
  formatAnnouncementDate,
  isAnnouncementVisibleToMembers,
} from '../utils/announcementHelpers.js';

function MemberAnnouncementDetailPage() {
  const { announcementId } = useParams();
  const { announcements } = useMemberProfile();

  const match = announcements.find((item) => item.id === announcementId);
  const announcement =
    match && isAnnouncementVisibleToMembers(match) ? match : null;

  useDocumentTitle(
    announcement ? announcement.title : 'Announcement Unavailable',
  );

  if (!announcement) {
    return (
      <section className="rounded-3xl border border-dashed border-brand-border bg-white p-8 text-center sm:p-12">
        <Megaphone className="mx-auto h-10 w-10 text-brand-muted" aria-hidden="true" />
        <h1 className="mt-4 text-2xl font-bold text-brand-text">
          Announcement unavailable
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-brand-muted">
          This announcement may be a draft, archived by administrators, or does not exist.
        </p>
        <Link
          to="/dashboard/announcements"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-green px-5 py-3 text-sm font-bold text-white hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Announcements
        </Link>
      </section>
    );
  }

  const paragraphs = String(announcement.content || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="space-y-6">
      <Link
        to="/dashboard/announcements"
        className="inline-flex items-center gap-2 text-sm font-bold text-brand-green hover:text-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Announcements
      </Link>

      <article className="overflow-hidden rounded-3xl border border-brand-border bg-white shadow-card">
        {announcement.priority === ANNOUNCEMENT_PRIORITIES.URGENT && (
          <div className="flex items-center gap-2 border-b border-red-200 bg-red-50 px-5 py-3 text-xs font-bold text-red-800 sm:px-8">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            Urgent Notice — Demonstration Priority Tier
          </div>
        )}
        {announcement.priority === ANNOUNCEMENT_PRIORITIES.IMPORTANT && (
          <div className="flex items-center gap-2 border-b border-brand-yellow bg-brand-pale-yellow px-5 py-3 text-xs font-bold text-brand-black sm:px-8">
            <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
            Important Notice — Demonstration Priority Tier
          </div>
        )}

        <div className="p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <AnnouncementPriorityBadge priority={announcement.priority} />
            <span className="rounded-full bg-brand-neutral px-2.5 py-0.5 text-[11px] font-semibold text-brand-muted">
              {announcement.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-muted">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              Published {formatAnnouncementDate(announcement.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
              <FlaskConical className="h-3 w-3" aria-hidden="true" />
              Demo Notice
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
            {announcement.title}
          </h1>

          <p className="mt-3 max-w-3xl text-base font-medium leading-relaxed text-brand-text/85">
            {announcement.summary}
          </p>

          <div className="mt-6 space-y-4 border-t border-brand-border pt-6 text-sm leading-relaxed text-brand-muted sm:text-base">
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="max-w-3xl">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-brand-border bg-brand-neutral p-4 text-xs leading-relaxed text-brand-muted">
            All announcement content in this frontend prototype is fictional demonstration text. No real emails, push notifications, or official leadership directives are sent.
          </div>
        </div>
      </article>
    </div>
  );
}

export default MemberAnnouncementDetailPage;
