import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BriefcaseBusiness,
  CheckCircle2,
  GraduationCap,
  Lock,
  Mail,
  MapPin,
  Pencil,
  ShieldCheck,
  Sparkles,
  UserCheck,
  UserMinus,
  UserRound,
  X,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { useMemberProfile } from '../../components/member/MemberProfileContext.jsx';
import AdminMemberEditForm from '../../components/admin/AdminMemberEditForm.jsx';
import MemberStatusConfirmModal from '../../components/admin/MemberStatusConfirmModal.jsx';
import { ACCOUNT_STATUSES } from '../../data/adminMembers.js';
import { ROLES } from '../../data/roles.js';
import { getRoleMetadata } from '../../utils/roleAccess.js';
import {
  getFieldLabel,
  getInitials,
  getMemberCompletionSummary,
} from '../../utils/adminMemberHelpers.js';

function DetailRow({ label, value }) {
  return (
    <div>
      <dt className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-medium text-brand-text">
        {value ? value : <span className="italic text-brand-muted/75">Not supplied</span>}
      </dd>
    </div>
  );
}

function AdminMemberDetailPage() {
  const { memberId } = useParams();
  const { adminMembers, updateAdminMember, setAdminMemberStatus } = useMemberProfile();
  const member = adminMembers.find((item) => item.id === memberId);

  useDocumentTitle(member ? `${member.fullName} — Member Review` : 'Member Not Found');

  const [isEditing, setIsEditing] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [pendingStatus, setPendingStatus] = useState(null);

  if (!member) {
    return (
      <section className="rounded-3xl border border-dashed border-brand-border bg-white p-10 text-center">
        <UserRound className="mx-auto h-10 w-10 text-brand-muted" aria-hidden="true" />
        <h1 className="mt-4 text-2xl font-bold text-brand-text">Member record not found</h1>
        <p className="mt-2 text-sm text-brand-muted">
          No demonstration member matches the requested identifier.
        </p>
        <Link
          to="/admin/members"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-green px-5 py-3 text-sm font-bold text-white hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Member Management
        </Link>
      </section>
    );
  }

  const completion = getMemberCompletionSummary(member);
  const roleMeta = getRoleMetadata(member.role);
  const isSuspended = member.accountStatus === ACCOUNT_STATUSES.SUSPENDED;
  const isProtected = member.role === ROLES.SUPER_ADMIN;

  const visibilityLabel =
    member.visibility === 'private'
      ? 'Private (not in directory)'
      : member.visibility === 'extended'
        ? 'Extended directory'
        : 'Basic directory';

  function handleSave(values) {
    const result = updateAdminMember(member.id, values);
    setFeedback({
      kind: result.ok ? 'success' : 'error',
      message: result.message,
    });
    if (result.ok) {
      setIsEditing(false);
    }
  }

  function handleConfirmStatus() {
    if (!pendingStatus) return;
    const result = setAdminMemberStatus(member.id, pendingStatus);
    setFeedback({
      kind: result.ok ? 'success' : 'error',
      message: result.message,
    });
    setPendingStatus(null);
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/admin/members"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:text-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/20"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Member Management
        </Link>
      </div>

      <section className="rounded-3xl border border-brand-border bg-white p-5 shadow-card sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            {member.photoPreview ? (
              <img
                src={member.photoPreview}
                alt={`${member.fullName} profile`}
                className="h-16 w-16 shrink-0 rounded-2xl object-cover ring-2 ring-brand-light-green"
              />
            ) : (
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-light-green text-xl font-bold text-brand-green"
                aria-hidden="true"
              >
                {getInitials(member.fullName)}
              </div>
            )}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-brand-text sm:text-3xl">
                  {member.fullName}
                </h1>
                {member.nickname && (
                  <span className="text-sm text-brand-muted">“{member.nickname}”</span>
                )}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${roleMeta.badgeClass}`}>
                  {roleMeta.shortLabel}
                </span>
                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    isSuspended
                      ? 'border border-red-200 bg-red-50 text-red-800'
                      : 'border border-brand-green/20 bg-brand-light-green text-brand-dark-green'
                  }`}
                >
                  {isSuspended ? 'Suspended' : 'Active'}
                </span>
                <span className="inline-flex rounded-full border border-brand-yellow/80 bg-brand-pale-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
                  Authorized Admin View · Demo
                </span>
              </div>
              <p className="mt-2 text-xs text-brand-muted">
                ID: <code className="font-mono">{member.id}</code> · Registered {member.registeredAt}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {!isEditing && (
              <button
                type="button"
                onClick={() => {
                  setFeedback(null);
                  setIsEditing(true);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-green px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green/25"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
                Edit Profile
              </button>
            )}
            {isProtected ? (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-brand-neutral px-4 py-2.5 text-xs font-semibold text-brand-muted ring-1 ring-brand-border">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Protected Account
              </span>
            ) : (
              <button
                type="button"
                onClick={() =>
                  setPendingStatus(
                    isSuspended ? ACCOUNT_STATUSES.ACTIVE : ACCOUNT_STATUSES.SUSPENDED,
                  )
                }
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 ${
                  isSuspended
                    ? 'border border-brand-green bg-brand-light-green text-brand-dark-green hover:bg-brand-green hover:text-white focus-visible:ring-brand-green/20'
                    : 'border border-red-200 bg-red-50 text-red-800 hover:bg-red-100 focus-visible:ring-red-200'
                }`}
              >
                {isSuspended ? (
                  <>
                    <UserCheck className="h-4 w-4" aria-hidden="true" />
                    Reactivate Account
                  </>
                ) : (
                  <>
                    <UserMinus className="h-4 w-4" aria-hidden="true" />
                    Suspend Account
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </section>

      {feedback && (
        <div
          role={feedback.kind === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          className={`flex items-start justify-between gap-3 rounded-2xl border px-4 py-3.5 text-sm font-medium ${
            feedback.kind === 'error'
              ? 'border-red-200 bg-red-50 text-red-800'
              : 'border-brand-green/25 bg-brand-light-green text-brand-dark-green'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {feedback.kind === 'error' ? (
              <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden="true" />
            )}
            <span>{feedback.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss message"
            className="shrink-0 rounded-lg p-1 hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6" aria-labelledby="profile-review-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="profile-review-heading" className="text-lg font-bold text-brand-text">
              Profile Review &amp; Completion
            </h2>
            <p className="mt-0.5 text-xs text-brand-muted">
              Calculated with the shared GICOSA profile completion utility ({completion.importantCompleted} of {completion.importantTotal} important fields populated).
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                completion.isComplete
                  ? 'border border-brand-green/20 bg-brand-light-green text-brand-dark-green'
                  : 'border border-brand-yellow bg-brand-pale-yellow text-brand-black'
              }`}
            >
              {completion.statusLabel}
            </span>
            <span className="text-2xl font-bold text-brand-green">{completion.percentage}%</span>
          </div>
        </div>

        <div
          className="mt-4 h-3 overflow-hidden rounded-full bg-brand-neutral"
          role="progressbar"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow={completion.percentage}
          aria-label="Member profile completion"
        >
          <div
            className={`h-full rounded-full transition-[width] ${
              completion.isComplete ? 'bg-brand-green' : 'bg-brand-yellow'
            }`}
            style={{ width: `${completion.percentage}%` }}
          />
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {completion.sections.map((section) => {
            const sectionMissing = section.missing.map((key) => getFieldLabel(key));
            return (
              <article
                key={section.id}
                className="rounded-xl border border-brand-border bg-brand-neutral/50 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-brand-text">{section.label}</p>
                  <span className="text-xs font-bold text-brand-green">{section.percentage}%</span>
                </div>
                <p className="mt-1 text-[11px] text-brand-muted">
                  {section.completed} of {section.total} fields filled
                </p>
                {sectionMissing.length > 0 ? (
                  <p className="mt-2 text-[11px] leading-relaxed text-brand-black">
                    <span className="font-semibold">Missing:</span> {sectionMissing.join(', ')}
                  </p>
                ) : (
                  <p className="mt-2 text-[11px] font-semibold text-brand-dark-green">
                    All tracked fields complete
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {isEditing ? (
        <AdminMemberEditForm
          member={member}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2 text-brand-green">
              <UserRound className="h-4.5 w-4.5" aria-hidden="true" />
              <h2 className="text-base font-bold text-brand-text">A. Personal Information</h2>
            </div>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <DetailRow label="Full name" value={member.fullName} />
              <DetailRow label="School nickname" value={member.nickname} />
              <DetailRow
                label="Date of birth (Admin only)"
                value={
                  member.birthDay || member.birthMonth
                    ? [member.birthDay, member.birthMonth].filter(Boolean).join(' ')
                    : ''
                }
              />
              <DetailRow label="Marital status" value={member.maritalStatus} />
            </dl>
          </section>

          <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2 text-brand-green">
              <Mail className="h-4.5 w-4.5" aria-hidden="true" />
              <h2 className="text-base font-bold text-brand-text">B. Contact Information (Admin only)</h2>
            </div>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <DetailRow label="Email address" value={member.email} />
              <DetailRow label="WhatsApp number" value={member.whatsapp} />
              <DetailRow label="Alternative phone" value={member.alternativePhone} />
            </dl>
          </section>

          <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2 text-brand-green">
              <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
              <h2 className="text-base font-bold text-brand-text">C. Location</h2>
            </div>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <DetailRow label="Current city/town" value={member.city} />
              <DetailRow label="State / country" value={member.stateCountry} />
              <DetailRow label="Hometown" value={member.hometown} />
              <DetailRow label="Local Government Area" value={member.lga} />
            </dl>
          </section>

          <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2 text-brand-green">
              <BriefcaseBusiness className="h-4.5 w-4.5" aria-hidden="true" />
              <h2 className="text-base font-bold text-brand-text">D. Career &amp; Business</h2>
            </div>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <DetailRow label="Occupation" value={member.occupation} />
              <DetailRow label="Employment sector" value={member.employmentSector} />
              <DetailRow label="Workplace" value={member.workplace} />
              <DetailRow label="Business name" value={member.businessName} />
              <div className="sm:col-span-2">
                <DetailRow label="Business description" value={member.businessDescription} />
              </div>
            </dl>
          </section>

          <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2 text-brand-green">
              <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
              <h2 className="text-base font-bold text-brand-text">E. Education</h2>
            </div>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <DetailRow label="Institution" value={member.institution} />
              <DetailRow label="Course" value={member.course} />
              <DetailRow label="Qualification" value={member.qualification} />
            </dl>
          </section>

          <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2 text-brand-green">
              <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
              <h2 className="text-base font-bold text-brand-text">F. Skills &amp; Community Support</h2>
            </div>
            <dl className="mt-4 space-y-4">
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                  Skills
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {member.skills?.length ? (
                    member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-brand-light-green px-2.5 py-0.5 text-xs font-semibold text-brand-dark-green"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm italic text-brand-muted/75">None listed</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                  Services offered
                </dt>
                <dd className="mt-1 text-sm font-medium text-brand-text">
                  {member.services?.length ? member.services.join(', ') : <span className="italic text-brand-muted/75">None listed</span>}
                </dd>
              </div>
              <DetailRow label="Opportunities sought" value={member.opportunitiesSought} />
              <DetailRow
                label="Mentorship"
                value={
                  [
                    member.mentorshipOffered ? 'Offering mentorship' : null,
                    member.mentorshipNeeded ? 'Seeking mentorship' : null,
                  ]
                    .filter(Boolean)
                    .join(' · ') || 'Not specified'
                }
              />
              <DetailRow label="Support needs" value={member.supportNeeds} />
            </dl>
          </section>

          <section className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6 lg:col-span-2">
            <div className="flex items-center gap-2 text-brand-green">
              <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
              <h2 className="text-base font-bold text-brand-text">G. Account Information</h2>
            </div>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <DetailRow label="Registration date" value={member.registeredAt} />
              <DetailRow
                label="Account status"
                value={isSuspended ? 'Suspended (demo)' : 'Active (demo)'}
              />
              <DetailRow
                label="Profile completion"
                value={`${completion.percentage}% (${completion.statusLabel})`}
              />
              <DetailRow label="Directory visibility" value={visibilityLabel} />
            </dl>
            <p className="mt-4 rounded-xl border border-brand-border bg-brand-neutral px-4 py-3 text-xs text-brand-muted">
              Role assignment (<strong className="text-brand-text">{roleMeta.shortLabel}</strong>) is read-only here. Only <strong className="text-brand-text">SUPER_ADMIN</strong> may appoint or revoke <strong className="text-brand-text">ADMIN</strong> roles inside Super Admin Management.
            </p>
          </section>
        </div>
      )}

      <MemberStatusConfirmModal
        member={pendingStatus ? member : null}
        nextStatus={pendingStatus}
        onCancel={() => setPendingStatus(null)}
        onConfirm={handleConfirmStatus}
      />
    </div>
  );
}

export default AdminMemberDetailPage;
