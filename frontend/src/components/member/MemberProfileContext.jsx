import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { INITIAL_MEMBER_PROFILE } from '../../data/memberProfile.js';
import { DEFAULT_REGISTRATION_ROLE, ROLES } from '../../data/roles.js';
import { INITIAL_ADMIN_ACTIVITY, INITIAL_ADMIN_DEMO_USERS } from '../../data/adminDashboard.js';
import {
  ACCOUNT_STATUSES,
  EDITABLE_ADMIN_MEMBER_FIELDS,
  INITIAL_ADMIN_MEMBERS,
} from '../../data/adminMembers.js';
import {
  canAccessAdminPortal,
  canPromoteToAdmin,
  canRevokeAdmin,
  normalizeRole,
} from '../../utils/roleAccess.js';

const MemberProfileContext = createContext(null);

export function MemberProfileProvider({ children }) {
  const [profile, setProfile] = useState(INITIAL_MEMBER_PROFILE);
  const [currentRole, setCurrentRole] = useState(DEFAULT_REGISTRATION_ROLE);
  const [adminUsers, setAdminUsers] = useState(INITIAL_ADMIN_DEMO_USERS);
  const [adminMembers, setAdminMembers] = useState(INITIAL_ADMIN_MEMBERS);
  const [adminActivity, setAdminActivity] = useState(INITIAL_ADMIN_ACTIVITY);
  const [notifications, setNotifications] = useState({
    opportunities: true,
    communityUpdates: true,
  });
  const [skills, setSkills] = useState([
    { id: 'skill-demo-1', name: 'Frontend development', category: 'Technology and IT', experience: 'Built community and portfolio interfaces.', years: '4' },
  ]);
  const [services, setServices] = useState([
    { id: 'service-demo-1', title: 'UI consultation', description: 'Practical feedback on accessible web interfaces.', category: 'Technology and IT', experience: 'Several frontend projects', availability: 'Weekends', contactMethod: 'WhatsApp', demo: true },
  ]);
  const [businesses, setBusinesses] = useState([
    { id: 'business-demo-1', name: 'Example Learning Studio', category: 'Education', products: 'Training and digital resources', description: 'A demonstration business profile for interface testing.', location: 'Jos, Nigeria', contactMethod: 'Email', link: '', demo: true },
  ]);
  const [supportRequests, setSupportRequests] = useState([
    { id: 'support-demo-1', category: 'Mentorship', need: 'Seeking guidance on building a professional portfolio.', active: true, demo: true },
  ]);
  const [mentorship, setMentorship] = useState({
    offered: true,
    offerAreas: 'Career guidance, frontend development',
    offerExperience: '4 years of practical project experience',
    offerDescription: 'I am happy to share practical lessons and review projects.',
    needed: true,
    needAreas: 'Community leadership',
    interests: 'Leadership and professional growth',
    needDescription: 'Looking for guidance on leading effective set initiatives.',
  });
  const [communitySupport, setCommunitySupport] = useState([
    { id: 'community-demo-1', area: 'Mentorship', description: 'Available to review CVs and discuss career direction.', availability: 'Available', demo: true },
  ]);

  const setDemoRole = useCallback((nextRole) => {
    const valid = normalizeRole(nextRole);
    if (!valid) return;
    setCurrentRole(valid);
  }, []);

  const promoteMemberToAdmin = useCallback(
    (userId) => {
      const target = adminUsers.find((user) => user.id === userId);
      if (!target) {
        return { ok: false, message: 'Demo user account was not found.' };
      }
      if (!canPromoteToAdmin(currentRole, target)) {
        return {
          ok: false,
          message: 'Only SUPER_ADMIN may promote an eligible MEMBER to ADMIN.',
        };
      }
      setAdminUsers((current) =>
        current.map((user) =>
          user.id === userId ? { ...user, role: ROLES.ADMIN } : user,
        ),
      );
      setAdminActivity((current) => [
        {
          id: `act-role-${Date.now()}`,
          category: 'role',
          title: 'Admin role granted (temporary demo)',
          description: `${target.fullName} was promoted from MEMBER to ADMIN in frontend state.`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);
      return {
        ok: true,
        message: `${target.fullName} was temporarily promoted to ADMIN for this demonstration.`,
      };
    },
    [adminUsers, currentRole],
  );

  const revokeAdminRole = useCallback(
    (userId) => {
      const target = adminUsers.find((user) => user.id === userId);
      if (!target) {
        return { ok: false, message: 'Demo user account was not found.' };
      }
      if (target.isProtectedSuperAdmin || target.role === ROLES.SUPER_ADMIN) {
        return {
          ok: false,
          message: 'The SUPER_ADMIN account is protected and cannot be revoked or demoted.',
        };
      }
      if (!canRevokeAdmin(currentRole, target)) {
        return {
          ok: false,
          message: 'Only SUPER_ADMIN may revoke an ADMIN role.',
        };
      }
      setAdminUsers((current) =>
        current.map((user) =>
          user.id === userId ? { ...user, role: ROLES.MEMBER } : user,
        ),
      );
      setAdminActivity((current) => [
        {
          id: `act-role-${Date.now()}`,
          category: 'role',
          title: 'Admin role revoked (temporary demo)',
          description: `${target.fullName} was returned from ADMIN to MEMBER in frontend state.`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);
      return {
        ok: true,
        message: `${target.fullName} had their ADMIN role temporarily revoked for this demonstration.`,
      };
    },
    [adminUsers, currentRole],
  );

  const updateAdminMember = useCallback(
    (memberId, updates) => {
      if (!canAccessAdminPortal(currentRole)) {
        return {
          ok: false,
          message: 'Only authorized administrators may edit member records.',
        };
      }
      const target = adminMembers.find((member) => member.id === memberId);
      if (!target) {
        return { ok: false, message: 'Demo member record was not found.' };
      }

      const safePatch = {};
      EDITABLE_ADMIN_MEMBER_FIELDS.forEach((field) => {
        if (Object.prototype.hasOwnProperty.call(updates, field)) {
          safePatch[field] =
            typeof updates[field] === 'string' ? updates[field].trim() : updates[field];
        }
      });

      setAdminMembers((current) =>
        current.map((member) =>
          member.id === memberId ? { ...member, ...safePatch } : member,
        ),
      );

      const updatedName = safePatch.fullName || target.fullName;
      setAdminActivity((current) => [
        {
          id: `act-member-edit-${Date.now()}`,
          category: 'profile',
          title: 'Member profile updated (admin demo)',
          description: `Temporary frontend edit saved for ${updatedName} (${memberId}).`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);

      return {
        ok: true,
        message: `Changes for ${updatedName} were saved to temporary demo state (not permanently persisted).`,
      };
    },
    [adminMembers, currentRole],
  );

  const setAdminMemberStatus = useCallback(
    (memberId, nextStatus) => {
      if (!canAccessAdminPortal(currentRole)) {
        return {
          ok: false,
          message: 'Only authorized administrators may change member account status.',
        };
      }
      if (
        nextStatus !== ACCOUNT_STATUSES.ACTIVE &&
        nextStatus !== ACCOUNT_STATUSES.SUSPENDED
      ) {
        return { ok: false, message: 'Unsupported account status.' };
      }
      const target = adminMembers.find((member) => member.id === memberId);
      if (!target) {
        return { ok: false, message: 'Demo member record was not found.' };
      }
      if (
        target.role === ROLES.SUPER_ADMIN &&
        nextStatus === ACCOUNT_STATUSES.SUSPENDED
      ) {
        return {
          ok: false,
          message: 'The primary SUPER_ADMIN account cannot be suspended.',
        };
      }

      setAdminMembers((current) =>
        current.map((member) =>
          member.id === memberId ? { ...member, accountStatus: nextStatus } : member,
        ),
      );

      const actionLabel =
        nextStatus === ACCOUNT_STATUSES.SUSPENDED ? 'suspended' : 'reactivated';
      setAdminActivity((current) => [
        {
          id: `act-member-status-${Date.now()}`,
          category: 'status',
          title: `Member account ${actionLabel} (demo)`,
          description: `${target.fullName} was temporarily marked ${nextStatus} in frontend state.`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);

      return {
        ok: true,
        message: `${target.fullName} was temporarily ${actionLabel} for this demonstration.`,
      };
    },
    [adminMembers, currentRole],
  );

  const value = useMemo(
    () => ({
      profile,
      setProfile,
      currentRole,
      setDemoRole,
      adminUsers,
      adminMembers,
      adminActivity,
      promoteMemberToAdmin,
      revokeAdminRole,
      updateAdminMember,
      setAdminMemberStatus,
      notifications,
      setNotifications,
      skills,
      setSkills,
      services,
      setServices,
      businesses,
      setBusinesses,
      supportRequests,
      setSupportRequests,
      mentorship,
      setMentorship,
      communitySupport,
      setCommunitySupport,
    }),
    [
      profile,
      currentRole,
      setDemoRole,
      adminUsers,
      adminMembers,
      adminActivity,
      promoteMemberToAdmin,
      revokeAdminRole,
      updateAdminMember,
      setAdminMemberStatus,
      notifications,
      skills,
      services,
      businesses,
      supportRequests,
      mentorship,
      communitySupport,
    ],
  );

  return (
    <MemberProfileContext.Provider value={value}>
      {children}
    </MemberProfileContext.Provider>
  );
}

export function useMemberProfile() {
  const context = useContext(MemberProfileContext);
  if (!context) {
    throw new Error('useMemberProfile must be used inside MemberProfileProvider');
  }
  return context;
}
