import { useMemo, useState } from 'react';
import {
  BarChart3,
  CalendarDays,
  Download,
  FlaskConical,
  Megaphone,
  MessageSquare,
  RotateCcw,
  Users,
  X,
} from 'lucide-react';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../../components/member/MemberProfileContext.jsx';
import { COMMUNICATION_CATEGORIES } from '../../data/communications.js';
import {
  buildAnnouncementsReport,
  buildCommunicationsReport,
  buildCsvString,
  buildEventsReport,
  buildMembershipReport,
  downloadCsvFile,
} from '../../utils/reportHelpers.js';
import {
  getAudienceLabel,
  getChannelLabel,
} from '../../utils/communicationHelpers.js';

function uniqueSorted(values = []) {
  return Array.from(new Set(values.filter(Boolean))).sort((a, b) =>
    a.localeCompare(b),
  );
}

function DistributionBars({ title, subtitle, items, accent = 'green' }) {
  const max = Math.max(1, ...items.map((item) => item.count));
  const barColor =
    accent === 'yellow'
      ? 'bg-brand-yellow'
      : accent === 'dark'
        ? 'bg-brand-dark-green'
        : 'bg-brand-green';

  return (
    <div className="rounded-2xl border border-brand-border bg-white p-5">
      <h3 className="text-base font-bold text-brand-text">{title}</h3>
      {subtitle && <p className="mt-0.5 text-xs text-brand-muted">{subtitle}</p>}
      {items.length === 0 ? (
        <p className="mt-4 text-xs text-brand-muted">No matching demonstration records.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {items.map((item) => {
            const pct = Math.round((item.count / max) * 100);
            return (
              <li key={item.label}>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="truncate font-semibold text-brand-text" title={item.label}>
                    {item.label}
                  </span>
                  <span className="shrink-0 font-bold text-brand-muted">{item.count}</span>
                </div>
                <div
                  className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-brand-neutral"
                  role="img"
                  aria-label={`${item.label}: ${item.count}`}
                >
                  <div
                    className={`h-full rounded-full ${barColor} transition-[width]`}
                    style={{ width: `${item.count > 0 ? Math.max(6, pct) : 0}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function SectionShell({
  id,
  title,
  subtitle,
  icon: Icon,
  countLabel,
  onExport,
  children,
}) {
  return (
    <section
      aria-labelledby={id}
      className="space-y-5 rounded-3xl border border-brand-border bg-white p-5 shadow-card sm:p-7"
    >
      <div className="flex flex-col gap-4 border-b border-brand-border pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2 text-brand-green">
            <Icon className="h-5 w-5" aria-hidden="true" />
            <p className="text-[11px] font-bold uppercase tracking-[0.18em]">Live Demo Report</p>
          </div>
          <h2 id={id} className="mt-1 text-xl font-bold text-brand-text sm:text-2xl">
            {title}
          </h2>
          <p className="mt-1 text-xs text-brand-muted">{subtitle}</p>
          <p className="mt-1 text-xs font-semibold text-brand-text" aria-live="polite">
            {countLabel}
          </p>
        </div>
        <button
          type="button"
          onClick={onExport}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-green px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Export CSV (Filtered)
        </button>
      </div>
      {children}
    </section>
  );
}

function AdminReportsPage() {
  useDocumentTitle('Reports & Insights');
  const {
    adminMembers,
    events,
    announcements,
    communications,
    logReportExport,
  } = useMemberProfile();

  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [exportFeedback, setExportFeedback] = useState('');

  // Per-dataset status/category filters so incompatible enums never mix.
  const [eventStatus, setEventStatus] = useState('ALL');
  const [eventCategory, setEventCategory] = useState('ALL');
  const [announcementStatus, setAnnouncementStatus] = useState('ALL');
  const [announcementCategory, setAnnouncementCategory] = useState('ALL');
  const [commStatus, setCommStatus] = useState('ALL');
  const [commCategory, setCommCategory] = useState('ALL');

  const dateRangeError =
    fromDate && toDate && fromDate > toDate
      ? 'From date cannot be later than To date. Correct the date range to apply date filtering.'
      : '';

  const effectiveRange = useMemo(
    () => (dateRangeError ? { fromDate: '', toDate: '' } : { fromDate, toDate }),
    [dateRangeError, fromDate, toDate],
  );

  const eventCategories = useMemo(
    () => uniqueSorted(events.map((e) => e.category)),
    [events],
  );
  const announcementCategories = useMemo(
    () => uniqueSorted(announcements.map((a) => a.category)),
    [announcements],
  );

  const membershipReport = useMemo(
    () => buildMembershipReport(adminMembers, effectiveRange),
    [adminMembers, effectiveRange],
  );
  const eventsReport = useMemo(
    () =>
      buildEventsReport(events, {
        ...effectiveRange,
        category: eventCategory,
        status: eventStatus,
      }),
    [events, effectiveRange, eventCategory, eventStatus],
  );
  const dateEventsReport = useMemo(
    () => buildEventsReport(events, effectiveRange),
    [events, effectiveRange],
  );
  const announcementsReport = useMemo(
    () =>
      buildAnnouncementsReport(announcements, {
        ...effectiveRange,
        category: announcementCategory,
        status: announcementStatus,
      }),
    [announcements, effectiveRange, announcementCategory, announcementStatus],
  );
  const dateAnnouncementsReport = useMemo(
    () => buildAnnouncementsReport(announcements, effectiveRange),
    [announcements, effectiveRange],
  );
  const communicationsReport = useMemo(
    () =>
      buildCommunicationsReport(communications, {
        ...effectiveRange,
        category: commCategory,
        status: commStatus,
      }),
    [communications, effectiveRange, commCategory, commStatus],
  );
  const dateCommunicationsReport = useMemo(
    () => buildCommunicationsReport(communications, effectiveRange),
    [communications, effectiveRange],
  );

  const hasDateFilters = Boolean(fromDate) || Boolean(toDate);

  function runCsvExport(reportName, filename, columns, rows) {
    const csv = buildCsvString(columns, rows);
    downloadCsvFile(filename, csv);
    logReportExport(reportName, rows.length);
    setExportFeedback(
      `Exported "${reportName}" (${rows.length} fictional demo rows) as ${filename}. No passwords, tokens, emails, or phone numbers were included.`,
    );
  }

  function exportMembers() {
    runCsvExport(
      'Membership Overview',
      'gicosa-demo-membership-report.csv',
      [
        { label: 'Member ID', key: 'id' },
        { label: 'Full Name', key: 'fullName' },
        { label: 'Account Status', key: 'accountStatus' },
        { label: 'Role', key: 'role' },
        { label: 'Location', key: 'location' },
        { label: 'Occupation Sector', key: 'sector' },
        { label: 'Registered Date', key: 'registeredAt' },
        { label: 'Profile Status', key: 'completionStatus' },
        { label: 'Completion (%)', key: 'completionPercent' },
      ],
      membershipReport.completionBreakdown,
    );
  }

  function exportEvents() {
    runCsvExport(
      'Events Summary',
      'gicosa-demo-events-report.csv',
      [
        { label: 'Event ID', key: 'id' },
        { label: 'Title', key: 'title' },
        { label: 'Category', key: 'category' },
        { label: 'Status', key: 'status' },
        { label: 'Featured', value: (r) => (r.featured ? 'Yes' : 'No') },
        { label: 'Start Date/Time', key: 'startDateTime' },
        { label: 'End Date/Time', key: 'endDateTime' },
        { label: 'Venue', key: 'venue' },
        { label: 'Location', key: 'location' },
        { label: 'Organizer', key: 'organizer' },
      ],
      eventsReport.records,
    );
  }

  function exportAnnouncements() {
    runCsvExport(
      'Announcements Summary',
      'gicosa-demo-announcements-report.csv',
      [
        { label: 'Announcement ID', key: 'id' },
        { label: 'Title', key: 'title' },
        { label: 'Category', key: 'category' },
        { label: 'Priority', key: 'priority' },
        { label: 'Status', key: 'status' },
        { label: 'Publication Date', key: 'publishedAt' },
        { label: 'Summary', key: 'summary' },
      ],
      announcementsReport.records,
    );
  }

  function exportCommunications() {
    runCsvExport(
      'Communications Summary',
      'gicosa-demo-communications-report.csv',
      [
        { label: 'Message ID', key: 'id' },
        { label: 'Subject', key: 'title' },
        { label: 'Category', key: 'category' },
        { label: 'Priority', key: 'priority' },
        {
          label: 'Audience',
          value: (r) => getAudienceLabel(r.audience, r.audienceGroup),
        },
        { label: 'Channel', value: (r) => getChannelLabel(r.channel) },
        { label: 'Status', key: 'status' },
        { label: 'Created Date', key: 'createdAt' },
        { label: 'Scheduled For', key: 'scheduledFor' },
        { label: 'Sent At (Simulated)', key: 'sentAt' },
        {
          label: 'Simulated Delivered',
          value: (r) => r.simulatedDelivery?.simulatedDelivered ?? 0,
        },
        {
          label: 'Simulated Failed',
          value: (r) => r.simulatedDelivery?.simulatedFailed ?? 0,
        },
      ],
      communicationsReport.records,
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-brand-border bg-white p-5 shadow-card sm:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full border border-brand-green/20 bg-brand-light-green px-2.5 py-0.5 text-[11px] font-bold text-brand-dark-green">
                Derived From Live Demo State
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
                <FlaskConical className="h-3 w-3" aria-hidden="true" />
                Fictional Data Only — Not Official Statistics
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
              Reports &amp; Insights
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-brand-muted">
              Live summaries calculated strictly from the current fictional demo datasets for members, events, announcements, and simulated communications. CSV exports never include passwords, tokens, emails, or phone numbers.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-light-green px-4 py-2.5 text-xs font-bold text-brand-dark-green">
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
            CSV Export Ready
          </span>
        </div>
      </section>

      {exportFeedback && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start justify-between gap-3 rounded-2xl border border-brand-green/25 bg-brand-light-green px-4 py-3.5 text-sm font-medium text-brand-dark-green"
        >
          <div className="flex items-start gap-2.5">
            <Download className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden="true" />
            <span>{exportFeedback}</span>
          </div>
          <button
            type="button"
            onClick={() => setExportFeedback('')}
            aria-label="Dismiss message"
            className="shrink-0 rounded-lg p-1 hover:bg-black/5"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6" aria-labelledby="report-filters-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="report-filters-heading" className="text-base font-bold text-brand-text">
              Global Date Range Filter
            </h2>
            <p className="mt-0.5 text-xs text-brand-muted">
              Date range applies to all four reports. Status and category filters are set per section below so each dataset uses only its own valid values.
            </p>
          </div>
          {hasDateFilters && (
            <button
              type="button"
              onClick={() => {
                setFromDate('');
                setToDate('');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-white px-3.5 py-2 text-xs font-bold text-brand-text hover:border-brand-green hover:text-brand-green"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset dates
            </button>
          )}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="report-from" className="mb-1.5 block text-xs font-semibold text-brand-text">
              From date
            </label>
            <input
              id="report-from"
              type="date"
              value={fromDate}
              aria-invalid={Boolean(dateRangeError)}
              onChange={(e) => setFromDate(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            />
          </div>
          <div>
            <label htmlFor="report-to" className="mb-1.5 block text-xs font-semibold text-brand-text">
              To date
            </label>
            <input
              id="report-to"
              type="date"
              value={toDate}
              aria-invalid={Boolean(dateRangeError)}
              onChange={(e) => setToDate(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            />
          </div>
        </div>
        {dateRangeError && (
          <p role="alert" className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-800">
            {dateRangeError} Showing all dates until corrected.
          </p>
        )}
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="High-level report summaries">
        {[
          {
            title: 'Members',
            value: membershipReport.stats.total,
            detail: `${membershipReport.stats.active} active · ${membershipReport.stats.suspended} suspended · ${membershipReport.stats.completePercent}% complete`,
            icon: Users,
          },
          {
            title: 'Events',
            value: dateEventsReport.records.length,
            detail: `${dateEventsReport.stats.published} published · ${dateEventsReport.stats.draft} draft · ${dateEventsReport.stats.completed} completed`,
            icon: CalendarDays,
          },
          {
            title: 'Announcements',
            value: dateAnnouncementsReport.records.length,
            detail: `${dateAnnouncementsReport.stats.published} published · ${dateAnnouncementsReport.stats.draft} draft · ${dateAnnouncementsReport.stats.archived} archived`,
            icon: Megaphone,
          },
          {
            title: 'Communications',
            value: dateCommunicationsReport.records.length,
            detail: `${dateCommunicationsReport.stats.sent} sent (sim) · ${dateCommunicationsReport.stats.scheduled} scheduled · ${dateCommunicationsReport.stats.failed} failed (sim)`,
            icon: MessageSquare,
          },
        ].map(({ title, value, detail, icon: Icon }) => (
          <article key={title} className="rounded-2xl border border-brand-border bg-white p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light-green text-brand-green">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-4 text-3xl font-bold tracking-tight text-brand-text">{value}</p>
            <h2 className="mt-1 text-sm font-semibold text-brand-text">{title}</h2>
            <p className="mt-1 text-xs leading-relaxed text-brand-muted">{detail}</p>
          </article>
        ))}
      </section>

      <SectionShell
        id="membership-report-heading"
        title="Membership Report"
        subtitle="Derived from the live fictional admin member roster (12 demo records at initial load)."
        icon={Users}
        countLabel={`${membershipReport.stats.total} members in selected date range · average profile completion ${membershipReport.averageCompletionPercent}%`}
        onExport={exportMembers}
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <DistributionBars
            title="Active vs Suspended Accounts"
            subtitle="Account status in the filtered demo roster"
            items={membershipReport.byStatus}
            accent="green"
          />
          <DistributionBars
            title="Profile Completion Status"
            subtitle={`${membershipReport.averageCompletionPercent}% average field completion across filtered records`}
            items={membershipReport.byCompletion}
            accent="dark"
          />
          <DistributionBars
            title="Membership by Location"
            subtitle="Derived from fictional demo roster states"
            items={membershipReport.byLocation}
            accent="green"
          />
          <DistributionBars
            title="Membership by Occupation Sector"
            subtitle="Derived from fictional demo employmentSector fields"
            items={membershipReport.bySector}
            accent="dark"
          />
          <DistributionBars
            title="Membership by Occupation"
            subtitle="Derived from fictional demo occupation titles"
            items={membershipReport.byOccupation}
            accent="yellow"
          />
          <DistributionBars
            title="Demo Record Registration Dates by Month"
            subtitle="Snapshot distribution of registeredAt values in fictional records — NOT historical growth data"
            items={membershipReport.registrationsByMonth}
            accent="green"
          />
        </div>
      </SectionShell>

      <SectionShell
        id="events-report-heading"
        title="Events Report"
        subtitle="Derived from live event records (startDateTime used for date filtering). Draft events are included for admin visibility."
        icon={CalendarDays}
        countLabel={`Showing ${eventsReport.records.length} of ${dateEventsReport.records.length} date-filtered demo events`}
        onExport={exportEvents}
      >
        <div className="grid gap-3 rounded-2xl bg-brand-neutral/60 p-4 sm:grid-cols-3">
          <div>
            <label htmlFor="events-report-status" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Event status
            </label>
            <select
              id="events-report-status"
              value={eventStatus}
              onChange={(e) => setEventStatus(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All event statuses</option>
              <option value="PUBLISHED">Published</option>
              <option value="DRAFT">Draft</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>
          <div>
            <label htmlFor="events-report-category" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Event category
            </label>
            <select
              id="events-report-category"
              value={eventCategory}
              onChange={(e) => setEventCategory(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All event categories</option>
              {eventCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              type="button"
              onClick={() => {
                setEventStatus('ALL');
                setEventCategory('ALL');
              }}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-xs font-bold text-brand-text hover:border-brand-green hover:text-brand-green"
            >
              Reset event filters
            </button>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <DistributionBars
            title="Events by Status"
            subtitle={`${eventsReport.stats.completed} completed · ${eventsReport.stats.upcoming} upcoming (timing classification)`}
            items={eventsReport.byStatus}
            accent="green"
          />
          <DistributionBars
            title="Events by Category"
            subtitle="Categories present in the filtered event set"
            items={eventsReport.byCategory}
            accent="dark"
          />
        </div>
      </SectionShell>

      <SectionShell
        id="announcements-report-heading"
        title="Announcements Report"
        subtitle="Derived from live announcement records (publishedAt, falling back to createdAt, for date filtering)."
        icon={Megaphone}
        countLabel={`Showing ${announcementsReport.records.length} of ${dateAnnouncementsReport.records.length} date-filtered demo announcements`}
        onExport={exportAnnouncements}
      >
        <div className="grid gap-3 rounded-2xl bg-brand-neutral/60 p-4 sm:grid-cols-3">
          <div>
            <label htmlFor="announcements-report-status" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Announcement status
            </label>
            <select
              id="announcements-report-status"
              value={announcementStatus}
              onChange={(e) => setAnnouncementStatus(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All announcement statuses</option>
              <option value="PUBLISHED">Published</option>
              <option value="DRAFT">Draft</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>
          <div>
            <label htmlFor="announcements-report-category" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Announcement category
            </label>
            <select
              id="announcements-report-category"
              value={announcementCategory}
              onChange={(e) => setAnnouncementCategory(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All announcement categories</option>
              {announcementCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              type="button"
              onClick={() => {
                setAnnouncementStatus('ALL');
                setAnnouncementCategory('ALL');
              }}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-xs font-bold text-brand-text hover:border-brand-green hover:text-brand-green"
            >
              Reset announcement filters
            </button>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <DistributionBars
            title="Announcements by Status"
            subtitle={`${announcementsReport.stats.published} published · ${announcementsReport.stats.draft} draft · ${announcementsReport.stats.archived} archived`}
            items={announcementsReport.byStatus}
            accent="green"
          />
          <DistributionBars
            title="Announcements by Priority"
            subtitle="Filtered fictional announcement records"
            items={announcementsReport.byPriority}
            accent="yellow"
          />
        </div>
      </SectionShell>

      <SectionShell
        id="communications-report-heading"
        title="Communications Report"
        subtitle="Derived from Communications Centre records. Delivery figures are simulations only — no external messages were sent."
        icon={MessageSquare}
        countLabel={`Showing ${communicationsReport.records.length} of ${dateCommunicationsReport.records.length} date-filtered demo communications`}
        onExport={exportCommunications}
      >
        <div className="grid gap-3 rounded-2xl bg-brand-neutral/60 p-4 sm:grid-cols-3">
          <div>
            <label htmlFor="communications-report-status" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Communication status
            </label>
            <select
              id="communications-report-status"
              value={commStatus}
              onChange={(e) => setCommStatus(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All communication statuses</option>
              <option value="DRAFT">Draft</option>
              <option value="SCHEDULED">Scheduled</option>
              <option value="SENT">Sent (simulated)</option>
              <option value="FAILED">Failed (simulated)</option>
            </select>
          </div>
          <div>
            <label htmlFor="communications-report-category" className="mb-1.5 block text-xs font-semibold text-brand-text">
              Communication category
            </label>
            <select
              id="communications-report-category"
              value={commCategory}
              onChange={(e) => setCommCategory(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-text outline-none focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
            >
              <option value="ALL">All communication categories</option>
              {COMMUNICATION_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              type="button"
              onClick={() => {
                setCommStatus('ALL');
                setCommCategory('ALL');
              }}
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2.5 text-xs font-bold text-brand-text hover:border-brand-green hover:text-brand-green"
            >
              Reset communication filters
            </button>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <DistributionBars
            title="Communications by Status"
            subtitle={`${communicationsReport.simulatedDelivered} simulated delivered · ${communicationsReport.simulatedFailed} simulated failed`}
            items={communicationsReport.byStatus}
            accent="dark"
          />
          <DistributionBars
            title="Communications by Channel"
            subtitle="Simulated channel selection across filtered messages"
            items={communicationsReport.byChannel}
            accent="green"
          />
        </div>
      </SectionShell>
    </div>
  );
}

export default AdminReportsPage;
