import { AlertTriangle, CheckCircle2, FileText, Info, Star } from 'lucide-react';
import { EVENT_STATUSES } from '../../data/events.js';
import {
  ANNOUNCEMENT_PRIORITIES,
  ANNOUNCEMENT_STATUSES,
} from '../../data/announcements.js';

export function EventStatusBadge({ status }) {
  if (status === EVENT_STATUSES.PUBLISHED) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-brand-green/20 bg-brand-light-green px-2.5 py-0.5 text-[11px] font-bold text-brand-dark-green">
        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
        Published
      </span>
    );
  }
  if (status === EVENT_STATUSES.COMPLETED) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-neutral px-2.5 py-0.5 text-[11px] font-bold text-brand-text">
        Completed
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
      <FileText className="h-3 w-3" aria-hidden="true" />
      Draft
    </span>
  );
}

export function EventTimingBadge({ timing }) {
  if (timing === 'UPCOMING') {
    return (
      <span className="inline-flex items-center rounded-full border border-brand-green/20 bg-brand-light-green px-2.5 py-0.5 text-[11px] font-bold text-brand-dark-green">
        Upcoming
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border border-brand-border bg-brand-neutral px-2.5 py-0.5 text-[11px] font-bold text-brand-muted">
      Past / Completed
    </span>
  );
}

export function FeaturedBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow bg-brand-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
      <Star className="h-3 w-3 fill-brand-black" aria-hidden="true" />
      Featured
    </span>
  );
}

export function AnnouncementStatusBadge({ status }) {
  if (status === ANNOUNCEMENT_STATUSES.PUBLISHED) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-brand-green/20 bg-brand-light-green px-2.5 py-0.5 text-[11px] font-bold text-brand-dark-green">
        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
        Published
      </span>
    );
  }
  if (status === ANNOUNCEMENT_STATUSES.ARCHIVED) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-neutral px-2.5 py-0.5 text-[11px] font-bold text-brand-muted">
        Archived
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
      <FileText className="h-3 w-3" aria-hidden="true" />
      Draft
    </span>
  );
}

export function AnnouncementPriorityBadge({ priority }) {
  if (priority === ANNOUNCEMENT_PRIORITIES.URGENT) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-[11px] font-bold text-red-800">
        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
        Urgent
      </span>
    );
  }
  if (priority === ANNOUNCEMENT_PRIORITIES.IMPORTANT) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-brand-yellow bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
        <Info className="h-3 w-3" aria-hidden="true" />
        Important
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border border-brand-border bg-white px-2.5 py-0.5 text-[11px] font-semibold text-brand-muted">
      Normal
    </span>
  );
}
