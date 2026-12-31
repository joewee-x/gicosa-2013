import { FlaskConical } from 'lucide-react';
import { useMemberProfile } from '../member/MemberProfileContext.jsx';
import { DEMO_ROLE_SWITCHER_ENABLED, ROLE_ORDER } from '../../data/roles.js';
import { getRoleLabel } from '../../utils/roleAccess.js';

/**
 * Clearly labelled testing control for exercising MEMBER, ADMIN, and
 * SUPER_ADMIN experiences in this frontend-only build.
 *
 * Not a production authentication or role-assignment feature.
 */
function DemoRoleSwitcher({ compact = false, idPrefix = 'demo-role' }) {
  const { currentRole, setDemoRole } = useMemberProfile();

  if (!DEMO_ROLE_SWITCHER_ENABLED) {
    return null;
  }

  const selectId = `${idPrefix}-select`;

  if (compact) {
    return (
      <div className="flex max-w-full items-center gap-1.5 rounded-full border border-brand-yellow/60 bg-brand-pale-yellow px-2.5 py-1.5 sm:gap-2 sm:px-3">
        <FlaskConical className="h-3.5 w-3.5 shrink-0 text-brand-text" aria-hidden="true" />
        <label htmlFor={selectId} className="sr-only">
          Demo role preview (testing only)
        </label>
        <span className="hidden text-[11px] font-bold uppercase tracking-wider text-brand-text sm:inline">
          Demo Role:
        </span>
        <select
          id={selectId}
          value={currentRole}
          onChange={(event) => setDemoRole(event.target.value)}
          className="max-w-[116px] truncate bg-transparent text-[11px] font-bold text-brand-black outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30 sm:max-w-none sm:text-xs"
        >
          {ROLE_ORDER.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-brand-yellow/70 bg-brand-pale-yellow p-3.5">
      <div className="flex items-center gap-2">
        <FlaskConical className="h-4 w-4 shrink-0 text-brand-text" aria-hidden="true" />
        <p className="text-[11px] font-bold uppercase tracking-wider text-brand-text">
          Demo Role Preview
        </p>
      </div>
      <p className="mt-1 text-[11px] leading-snug text-brand-muted">
        Testing control only. Not a production feature.
      </p>
      <label htmlFor={selectId} className="sr-only">
        Switch simulated demonstration role
      </label>
      <select
        id={selectId}
        value={currentRole}
        onChange={(event) => setDemoRole(event.target.value)}
        className="mt-2.5 w-full rounded-xl border border-brand-border bg-white px-3 py-2 text-xs font-semibold text-brand-text outline-none transition focus-visible:border-brand-green focus-visible:ring-4 focus-visible:ring-brand-green/20"
      >
        {ROLE_ORDER.map((role) => (
          <option key={role} value={role}>
            {getRoleLabel(role)} ({role})
          </option>
        ))}
      </select>
    </div>
  );
}

export default DemoRoleSwitcher;
