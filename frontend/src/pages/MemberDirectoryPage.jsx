import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  Grid2X2,
  List,
  MapPin,
  Search,
  UsersRound,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import InnerPageHero from '../components/common/InnerPageHero.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../components/member/MemberProfileContext.jsx';
import { INNER_PAGE_COPY } from '../data/innerPages.js';
import { createCurrentDemoMember, DEMO_DIRECTORY_MEMBERS } from '../data/memberDirectory.js';
import { getDirectoryVisibleMembers } from '../utils/memberDirectoryPrivacy.js';

const PAGE_SIZE = 6;
const EMPTY_FILTERS = {
  city: '',
  state: '',
  occupation: '',
  sector: '',
  skillCategory: '',
  businessCategory: '',
};

function uniqueSorted(values) {
  return [...new Set(values.filter(Boolean))].sort((first, second) => first.localeCompare(second));
}

function initialsFor(name) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
}

function matchesSearch(member, search) {
  if (!search) return true;
  const searchableValues = [
    member.fullName,
    member.nickname,
    member.occupation,
    member.employmentSector,
    ...((member.skills || []).flatMap(({ name, category }) => [name, category])),
    ...((member.services || []).flatMap(({ title, category }) => [title, category])),
    member.business?.name,
    member.business?.category,
  ];
  return searchableValues.some((value) => value?.toLocaleLowerCase().includes(search));
}

function MemberCard({ member, view, onSelect }) {
  const skills = member.skills || [];
  const isList = view === 'list';

  return (
    <article className={`rounded-2xl border border-brand-border bg-white p-5 transition hover:border-brand-green/40 hover:shadow-card ${isList ? 'sm:flex sm:items-start sm:gap-5' : ''}`}>
      <div className={`flex min-w-0 flex-1 gap-4 ${isList ? 'items-start' : 'items-start'}`}>
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-light-green text-lg font-bold text-brand-green" aria-hidden="true">
          {initialsFor(member.fullName)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold leading-tight">{member.fullName}</h3>
            {member.nickname && <span className="text-sm text-brand-muted">“{member.nickname}”</span>}
            <span className="rounded-full bg-brand-pale-yellow px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-text">Demo</span>
          </div>
          <p className="mt-1 text-sm font-medium text-brand-green">{member.occupation || 'Occupation not shared'}</p>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-brand-muted">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{[member.currentCity, member.currentStateCountry].filter(Boolean).join(', ') || 'Location not shared'}</span>
          </p>
          {member.employmentSector && <p className="mt-1 text-xs text-brand-muted">{member.employmentSector}</p>}
          {(skills.length > 0 || member.business?.name) && (
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.slice(0, 3).map((skill) => (
                <span key={`${skill.name}-${skill.category}`} className="rounded-full bg-brand-neutral px-3 py-1 text-xs font-medium text-brand-text">{skill.name}</span>
              ))}
              {member.business?.name && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light-green px-3 py-1 text-xs font-medium text-brand-dark-green">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />{member.business.name}
                </span>
              )}
              {skills.length > 3 && <span className="rounded-full bg-brand-neutral px-3 py-1 text-xs text-brand-muted">+{skills.length - 3} skills</span>}
            </div>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={() => onSelect(member.id)}
        className={`mt-5 w-full rounded-xl border border-brand-green px-4 py-3 text-sm font-bold text-brand-green transition hover:bg-brand-light-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 ${isList ? 'sm:mt-0 sm:w-auto sm:shrink-0' : ''}`}
      >
        View demo profile
      </button>
    </article>
  );
}

function MemberPreview({ member, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key === 'Tab') {
        const focusable = event.currentTarget.querySelectorAll('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }
    const dialog = closeButtonRef.current?.closest('[role="dialog"]');
    dialog?.addEventListener('keydown', closeOnEscape);
    return () => {
      dialog?.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [onClose]);

  const hasProfessionalDetails = Boolean(
    member.description ||
    member.skills?.length ||
    member.services?.length ||
    member.business ||
    member.education,
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-brand-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-5" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="member-preview-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-brand-border bg-white p-5 shadow-card-elevated sm:rounded-3xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-light-green text-lg font-bold text-brand-green" aria-hidden="true">
              {initialsFor(member.fullName)}
            </div>
            <div className="min-w-0">
              <p className="eyebrow-label">Fictional demo profile</p>
              <h2 id="member-preview-title" className="mt-1 text-2xl font-bold">{member.fullName}</h2>
            </div>
          </div>
          <button ref={closeButtonRef} type="button" onClick={onClose} aria-label="Close profile preview" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-brand-muted hover:bg-brand-neutral focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <dl className="mt-6 grid gap-4 rounded-2xl bg-brand-neutral p-4 sm:grid-cols-2">
          {member.nickname && <div><dt className="text-xs font-bold uppercase tracking-wider text-brand-muted">School nickname</dt><dd className="mt-1 font-semibold">{member.nickname}</dd></div>}
          <div><dt className="text-xs font-bold uppercase tracking-wider text-brand-muted">Current location</dt><dd className="mt-1 font-semibold">{[member.currentCity, member.currentStateCountry].filter(Boolean).join(', ') || 'Not shared'}</dd></div>
          <div><dt className="text-xs font-bold uppercase tracking-wider text-brand-muted">Occupation</dt><dd className="mt-1 font-semibold">{member.occupation || 'Not shared'}</dd></div>
          {member.employmentSector && <div><dt className="text-xs font-bold uppercase tracking-wider text-brand-muted">Employment sector</dt><dd className="mt-1 font-semibold">{member.employmentSector}</dd></div>}
        </dl>

        {hasProfessionalDetails ? (
          <div className="mt-6 space-y-5">
            {member.description && <section><h3 className="font-bold">About this professional</h3><p className="mt-2 text-sm leading-relaxed text-brand-muted">{member.description}</p></section>}
            {member.skills?.length > 0 && (
              <section>
                <h3 className="font-bold">Skills</h3>
                <div className="mt-2 flex flex-wrap gap-2">{member.skills.map((skill) => <span key={`${skill.name}-${skill.category}`} className="rounded-full bg-brand-light-green px-3 py-1.5 text-sm font-medium text-brand-dark-green">{skill.name}{skill.category ? ` · ${skill.category}` : ''}</span>)}</div>
              </section>
            )}
            {member.services?.length > 0 && (
              <section>
                <h3 className="font-bold">Services offered</h3>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">{member.services.map((service) => <article key={`${service.title}-${service.category}`} className="rounded-xl border border-brand-border p-4"><p className="font-semibold">{service.title}</p><p className="mt-1 text-sm text-brand-muted">{service.description}</p>{service.category && <p className="mt-2 text-xs font-medium text-brand-green">{service.category}</p>}</article>)}</div>
              </section>
            )}
            {member.business && (
              <section className="rounded-2xl border border-brand-border p-4">
                <h3 className="flex items-center gap-2 font-bold"><Building2 className="h-4 w-4 text-brand-green" aria-hidden="true" />Business</h3>
                <p className="mt-2 font-semibold">{member.business.name}</p>
                <p className="mt-1 text-sm text-brand-muted">{member.business.category}{member.business.location ? ` · ${member.business.location}` : ''}</p>
                {member.business.description && <p className="mt-2 text-sm leading-relaxed text-brand-muted">{member.business.description}</p>}
                {member.business.products && <p className="mt-2 text-sm"><span className="font-semibold">Offers:</span> {member.business.products}</p>}
              </section>
            )}
            {member.education && (
              <section className="rounded-2xl border border-brand-border p-4">
                <h3 className="flex items-center gap-2 font-bold"><GraduationCap className="h-4 w-4 text-brand-green" aria-hidden="true" />Education shared for directory</h3>
                <p className="mt-2 font-semibold">{member.education.institution}</p>
                <p className="mt-1 text-sm text-brand-muted">{[member.education.course, member.education.qualification].filter(Boolean).join(' · ')}</p>
              </section>
            )}
          </div>
        ) : (
          <p className="mt-6 rounded-xl border border-brand-border bg-white p-4 text-sm text-brand-muted">
            No professional information was approved for this demo preview.
          </p>
        )}
        <p className="mt-6 rounded-xl bg-brand-pale-yellow px-4 py-3 text-xs leading-relaxed text-brand-text">
          Demo-only privacy preview. This client-side filtering is not real access control; a future backend must enforce every visibility choice.
        </p>
      </section>
    </div>
  );
}

function MemberDirectoryPage({ publicPage = false }) {
  const publicMembersCopy = INNER_PAGE_COPY.members;
  useDocumentTitle(publicPage ? publicMembersCopy.documentTitle : 'Member Directory | GICOSA');
  const { profile, skills, services, businesses } = useMemberProfile();
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [view, setView] = useState('grid');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedId, setSelectedId] = useState(null);

  const members = useMemo(() => {
    const currentDemoMember = createCurrentDemoMember(profile, skills, services, businesses);
    return getDirectoryVisibleMembers([...DEMO_DIRECTORY_MEMBERS, currentDemoMember]);
  }, [profile, skills, services, businesses]);

  const filterOptions = useMemo(() => ({
    city: uniqueSorted(members.map((member) => member.currentCity)),
    state: uniqueSorted(members.map((member) => member.currentStateCountry)),
    occupation: uniqueSorted(members.map((member) => member.occupation)),
    sector: uniqueSorted(members.map((member) => member.employmentSector)),
    skillCategory: uniqueSorted(members.flatMap((member) => (member.skills || []).map((skill) => skill.category))),
    businessCategory: uniqueSorted(members.map((member) => member.business?.category)),
  }), [members]);

  const filteredMembers = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return members.filter((member) => {
      if (!matchesSearch(member, query)) return false;
      if (filters.city && member.currentCity !== filters.city) return false;
      if (filters.state && member.currentStateCountry !== filters.state) return false;
      if (filters.occupation && member.occupation !== filters.occupation) return false;
      if (filters.sector && member.employmentSector !== filters.sector) return false;
      if (filters.skillCategory && !member.skills?.some((skill) => skill.category === filters.skillCategory)) return false;
      if (filters.businessCategory && member.business?.category !== filters.businessCategory) return false;
      return true;
    });
  }, [filters, members, search]);

  const selectedMember = members.find((member) => member.id === selectedId) || null;
  const hasActiveFilters = search.trim() || Object.values(filters).some(Boolean);
  const featured = members.filter((member) => member.featured).slice(0, 3);
  const recentlyAdded = members.filter((member) => member.recentlyAdded).slice(0, 4);
  const distinctCities = new Set(members.map((member) => member.currentCity).filter(Boolean)).size;
  const skilledMembers = members.filter((member) => member.skills?.length).length;
  const businessMembers = members.filter((member) => member.business?.name).length;

  function clearFilters() {
    setSearch('');
    setFilters(EMPTY_FILTERS);
    setVisibleCount(PAGE_SIZE);
  }

  function updateSearch(event) {
    setSearch(event.target.value);
    setVisibleCount(PAGE_SIZE);
  }

  function updateFilter(event) {
    const { name, value } = event.target;
    setFilters((current) => ({ ...current, [name]: value }));
    setVisibleCount(PAGE_SIZE);
  }

  function selectMember(memberId) {
    if (members.some((member) => member.id === memberId)) setSelectedId(memberId);
  }

  const closePreview = useCallback(() => setSelectedId(null), []);

  const directoryContent = (
    <>
      {!publicPage && (
        <header>
          <p className="eyebrow-label">Find your community</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Member Directory</h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-brand-muted sm:text-base">
            Discover your fellow set members, explore their professional journeys and grow together.
          </p>
        </header>
      )}

      <div className="rounded-2xl border border-brand-yellow/60 bg-brand-pale-yellow px-4 py-4 text-sm leading-relaxed text-brand-text sm:px-5">
        <p className="font-bold">Demonstration directory — fictional records only</p>
        <p className="mt-1">These names and figures are sample data for interface testing. They do not represent actual GICOSA members or membership statistics.</p>
      </div>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Demonstration directory overview">
        {[
          { label: 'Visible demo profiles', value: members.length, detail: 'Privacy-filtered records', icon: UsersRound },
          { label: 'Demo locations', value: distinctCities, detail: 'Cities represented', icon: MapPin },
          { label: 'Profiles with skills', value: skilledMembers, detail: 'Skills approved for display', icon: BriefcaseBusiness },
          { label: 'Profiles with businesses', value: businessMembers, detail: 'Business details approved', icon: Building2 },
        ].map(({ label, value, detail, icon: Icon }) => (
          <article key={label} className="rounded-2xl border border-brand-border bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">{label}</p>
              <Icon className="h-5 w-5 text-brand-green" aria-hidden="true" />
            </div>
            <p className="mt-3 text-3xl font-bold text-brand-green">{value}</p>
            <p className="mt-1 text-xs text-brand-muted">{detail}</p>
          </article>
        ))}
      </section>

      {(featured.length > 0 || recentlyAdded.length > 0) && (
        <section className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]" aria-label="Demo member discovery highlights">
          {featured.length > 0 && (
            <div className="rounded-2xl border border-brand-border bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold">Featured demo profiles</h2>
                <span className="rounded-full bg-brand-neutral px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-muted">Fictional selection</span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {featured.map((member) => (
                  <button key={member.id} type="button" onClick={() => selectMember(member.id)} className="rounded-xl border border-brand-border p-4 text-left transition hover:border-brand-green/40 hover:bg-brand-neutral focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light-green text-sm font-bold text-brand-green" aria-hidden="true">{initialsFor(member.fullName)}</span>
                    <span className="mt-3 block font-bold">{member.fullName}</span>
                    <span className="mt-1 block text-xs text-brand-muted">{member.occupation}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {recentlyAdded.length > 0 && (
            <div className="rounded-2xl border border-brand-border bg-white p-5">
              <h2 className="text-lg font-bold">Recently added demo profiles</h2>
              <p className="mt-1 text-sm text-brand-muted">Fictional examples added for discovery testing.</p>
              <ul className="mt-4 space-y-2">
                {recentlyAdded.map((member) => (
                  <li key={member.id}>
                    <button type="button" onClick={() => selectMember(member.id)} className="flex w-full items-center justify-between gap-3 rounded-lg px-2 py-2 text-left hover:bg-brand-neutral focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20">
                      <span className="font-semibold">{member.fullName}</span>
                      <span className="text-xs text-brand-muted">{member.currentCity}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      <section className="rounded-2xl border border-brand-border bg-white p-4 sm:p-5" aria-labelledby="directory-tools-title">
        <h2 id="directory-tools-title" className="text-lg font-bold">Find a member</h2>
        <div className="relative mt-4">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-muted" aria-hidden="true" />
          <label className="sr-only" htmlFor="directory-search">Search members</label>
          <input
            id="directory-search"
            type="search"
            value={search}
            onChange={updateSearch}
            placeholder="Search name, nickname, occupation, skills or business"
            className="w-full rounded-xl border border-brand-border bg-white py-3.5 pl-12 pr-12 text-base outline-none focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
          />
          {search && (
            <button type="button" onClick={() => { setSearch(''); setVisibleCount(PAGE_SIZE); }} aria-label="Clear search" className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-brand-muted hover:bg-brand-neutral focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {[
            ['city', 'Current city / town', filterOptions.city, 'All cities / towns'],
            ['state', 'State / country', filterOptions.state, 'All states / countries'],
            ['occupation', 'Occupation', filterOptions.occupation, 'All occupations'],
            ['sector', 'Employment sector', filterOptions.sector, 'All employment sectors'],
            ['skillCategory', 'Skills category', filterOptions.skillCategory, 'All skill categories'],
            ['businessCategory', 'Business category', filterOptions.businessCategory, 'All business categories'],
          ].map(([name, label, options, allLabel]) => (
            <div key={name}>
              <label htmlFor={`filter-${name}`} className="mb-1.5 block text-xs font-semibold text-brand-muted">{label}</label>
              <select id={`filter-${name}`} name={name} value={filters[name]} onChange={updateFilter} className="w-full rounded-xl border border-brand-border bg-white px-3 py-3 text-sm outline-none focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20">
                <option value="">{allLabel}</option>
                {options.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-col gap-3 border-t border-brand-border pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p role="status" aria-live="polite" className="text-sm font-semibold text-brand-text">
            {filteredMembers.length} {filteredMembers.length === 1 ? 'matching profile' : 'matching profiles'}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {hasActiveFilters && <button type="button" onClick={clearFilters} className="rounded-lg px-3 py-2 text-sm font-bold text-brand-green underline underline-offset-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20">Clear search and filters</button>}
            <div className="ml-auto inline-flex rounded-xl border border-brand-border p-1" aria-label="Directory view">
              <button type="button" aria-label="Grid view" aria-pressed={view === 'grid'} onClick={() => setView('grid')} className={`flex h-10 w-10 items-center justify-center rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 ${view === 'grid' ? 'bg-brand-light-green text-brand-green' : 'text-brand-muted hover:bg-brand-neutral'}`}>
                <Grid2X2 className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" aria-label="List view" aria-pressed={view === 'list'} onClick={() => setView('list')} className={`flex h-10 w-10 items-center justify-center rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20 ${view === 'list' ? 'bg-brand-light-green text-brand-green' : 'text-brand-muted hover:bg-brand-neutral'}`}>
                <List className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {members.length === 0 ? (
        <section className="rounded-2xl border border-brand-border bg-white px-5 py-12 text-center">
          <UsersRound className="mx-auto h-9 w-9 text-brand-green" aria-hidden="true" />
          <h2 className="mt-4 text-xl font-bold">No demo members are available</h2>
          <p className="mt-2 text-sm text-brand-muted">There are no visible fictional profiles to show in this demo.</p>
          <button type="button" onClick={clearFilters} className="btn btn-primary mt-5 rounded-xl px-5 py-3 text-sm">Return to directory</button>
        </section>
      ) : filteredMembers.length === 0 ? (
        <section className="rounded-2xl border border-brand-border bg-white px-5 py-12 text-center">
          <Search className="mx-auto h-9 w-9 text-brand-green" aria-hidden="true" />
          <h2 className="mt-4 text-xl font-bold">{search.trim() ? 'No members match your search' : 'No profiles match these filters'}</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-brand-muted">
            {search.trim() ? 'Try a name, nickname, occupation, skill or business from the demo directory.' : 'Try changing one or more selections to broaden your results.'}
          </p>
          <button type="button" onClick={clearFilters} className="btn btn-primary mt-5 rounded-xl px-5 py-3 text-sm">Clear search and filters</button>
        </section>
      ) : (
        <>
          <section className={view === 'grid' ? 'grid gap-4 md:grid-cols-2' : 'space-y-4'} aria-label="Member directory results">
            {filteredMembers.slice(0, visibleCount).map((member) => (
              <MemberCard key={member.id} member={member} view={view} onSelect={selectMember} />
            ))}
          </section>
          {visibleCount < filteredMembers.length && (
            <div className="text-center">
              <button type="button" onClick={() => setVisibleCount((current) => current + PAGE_SIZE)} className="btn btn-outline-green rounded-xl px-6 py-3 text-sm">
                Load more members ({filteredMembers.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      )}

      <p className="rounded-xl border border-brand-border bg-white px-4 py-3 text-xs leading-relaxed text-brand-muted">
        Contact details, date of birth and account settings are never included in directory cards or previews. Private records are removed before search and filtering; this is a frontend demonstration, not server-side access control.
      </p>
      {selectedMember && <MemberPreview member={selectedMember} onClose={closePreview} />}
    </>
  );

  if (publicPage) {
    return (
      <main className="bg-brand-neutral">
        <InnerPageHero
          eyebrow={publicMembersCopy.eyebrow}
          title={publicMembersCopy.title}
          description={publicMembersCopy.description}
        />
        <section className="section-space bg-brand-neutral">
          <div className="site-container">
            <div className="space-y-7">{directoryContent}</div>
          </div>
        </section>
      </main>
    );
  }

  return <div className="space-y-7">{directoryContent}</div>;
}

export function DirectoryProfileUnavailablePage() {
  useDocumentTitle('Profile unavailable | GICOSA');

  return (
    <section className="mx-auto max-w-2xl rounded-3xl border border-brand-border bg-white px-5 py-12 text-center shadow-card sm:px-8">
      <UsersRound className="mx-auto h-10 w-10 text-brand-green" aria-hidden="true" />
      <p className="eyebrow-label mt-4">Demo directory</p>
      <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Profile unavailable</h1>
      <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-brand-muted">
        This profile may be private or may not exist. No profile details are available from this address.
      </p>
      <Link to="/dashboard/directory" className="btn btn-primary mt-6 inline-flex rounded-xl px-5 py-3 text-sm">
        Return to the directory
      </Link>
    </section>
  );
}

export default MemberDirectoryPage;
