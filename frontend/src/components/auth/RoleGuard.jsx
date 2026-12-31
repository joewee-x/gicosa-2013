import { useMemberProfile } from '../member/MemberProfileContext.jsx';
import { hasRole } from '../../utils/roleAccess.js';
import AccessDeniedPage from '../../pages/AccessDeniedPage.jsx';

/**
 * Reusable frontend route guard for role-based views.
 *
 * IMPORTANT: Client-side role checks are strictly for UI demonstration and
 * navigation hygiene. They are NOT a security boundary. The future GICOSA
 * backend MUST enforce all roles and permissions on the server.
 */
function RoleGuard({
  allowedRoles,
  children,
  title,
  description,
  backTo = '/dashboard',
  backLabel = 'Back to Member Dashboard',
  embedded = false,
}) {
  const { currentRole } = useMemberProfile();

  if (!hasRole(currentRole, allowedRoles)) {
    return (
      <AccessDeniedPage
        title={title}
        description={description}
        requiredRoles={allowedRoles}
        backTo={backTo}
        backLabel={backLabel}
        embedded={embedded}
      />
    );
  }

  return children;
}

export default RoleGuard;
