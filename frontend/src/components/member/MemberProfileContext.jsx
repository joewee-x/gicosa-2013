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
  EDITABLE_EVENT_FIELDS,
  EVENT_STATUSES,
  INITIAL_DEMO_EVENTS,
} from '../../data/events.js';
import {
  ANNOUNCEMENT_STATUSES,
  EDITABLE_ANNOUNCEMENT_FIELDS,
  INITIAL_DEMO_ANNOUNCEMENTS,
} from '../../data/announcements.js';
import {
  canAccessAdminPortal,
  canPromoteToAdmin,
  canRevokeAdmin,
  normalizeRole,
} from '../../utils/roleAccess.js';
import { normalizeEventStatus } from '../../utils/eventHelpers.js';
import {
  normalizeAnnouncementPriority,
  normalizeAnnouncementStatus,
} from '../../utils/announcementHelpers.js';

function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

const MemberProfileContext = createContext(null);

export function MemberProfileProvider({ children }) {
  const [profile, setProfile] = useState(INITIAL_MEMBER_PROFILE);
  const [currentRole, setCurrentRole] = useState(DEFAULT_REGISTRATION_ROLE);
  const [adminUsers, setAdminUsers] = useState(INITIAL_ADMIN_DEMO_USERS);
  const [adminMembers, setAdminMembers] = useState(INITIAL_ADMIN_MEMBERS);
  const [adminActivity, setAdminActivity] = useState(INITIAL_ADMIN_ACTIVITY);
  const [events, setEvents] = useState(INITIAL_DEMO_EVENTS);
  const [announcements, setAnnouncements] = useState(INITIAL_DEMO_ANNOUNCEMENTS);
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

  const createEvent = useCallback(
    (eventData, initialStatus = EVENT_STATUSES.DRAFT) => {
      if (!canAccessAdminPortal(currentRole)) {
        return {
          ok: false,
          message: 'Only authorized administrators may create events.',
        };
      }
      const normalizedStatus = normalizeEventStatus(initialStatus);
      const safeStatus =
        normalizedStatus === EVENT_STATUSES.PUBLISHED
          ? EVENT_STATUSES.PUBLISHED
          : EVENT_STATUSES.DRAFT;

      const safeFields = {};
      EDITABLE_EVENT_FIELDS.forEach((field) => {
        if (field === 'featured') {
          safeFields.featured = Boolean(eventData?.[field]);
        } else {
          safeFields[field] =
            typeof eventData?.[field] === 'string' ? eventData[field].trim() : '';
        }
      });

      const today = todayIsoDate();
      const newEvent = {
        id: `event-demo-${Date.now()}`,
        ...safeFields,
        status: safeStatus,
        createdAt: today,
        updatedAt: today,
        isDemo: true,
      };

      setEvents((current) => [newEvent, ...current]);
      setAdminActivity((current) => [
        {
          id: `act-event-create-${Date.now()}`,
          category: 'event',
          title:
            safeStatus === EVENT_STATUSES.PUBLISHED
              ? 'Event published (demo)'
              : 'Event draft created (demo)',
          description: `${newEvent.title} was saved as ${safeStatus} in frontend state.`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);

      return {
        ok: true,
        event: newEvent,
        message:
          safeStatus === EVENT_STATUSES.PUBLISHED
            ? `"${newEvent.title}" was published and is now visible in the member portal (demo state).`
            : `"${newEvent.title}" was saved as a draft (administrator-only).`,
      };
    },
    [currentRole],
  );

  const updateEvent = useCallback(
    (eventId, updates) => {
      if (!canAccessAdminPortal(currentRole)) {
        return {
          ok: false,
          message: 'Only authorized administrators may edit events.',
        };
      }
      const target = events.find((item) => item.id === eventId);
      if (!target) {
        return { ok: false, message: 'Event record was not found.' };
      }

      const safePatch = {};
      EDITABLE_EVENT_FIELDS.forEach((field) => {
        if (Object.prototype.hasOwnProperty.call(updates || {}, field)) {
          if (field === 'featured') {
            safePatch.featured = Boolean(updates[field]);
          } else {
            safePatch[field] =
              typeof updates[field] === 'string' ? updates[field].trim() : updates[field];
          }
        }
      });

      const updatedTitle = safePatch.title || target.title;
      setEvents((current) =>
        current.map((item) =>
          item.id === eventId
            ? { ...item, ...safePatch, updatedAt: todayIsoDate() }
            : item,
        ),
      );

      setAdminActivity((current) => [
        {
          id: `act-event-edit-${Date.now()}`,
          category: 'event',
          title: 'Event updated (demo)',
          description: `Temporary frontend changes saved for "${updatedTitle}".`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);

      return {
        ok: true,
        message: `"${updatedTitle}" was updated in temporary demo state.`,
      };
    },
    [currentRole, events],
  );

  const setEventStatus = useCallback(
    (eventId, nextStatus) => {
      if (!canAccessAdminPortal(currentRole)) {
        return {
          ok: false,
          message: 'Only authorized administrators may change event publication status.',
        };
      }
      const normalized = normalizeEventStatus(nextStatus);
      if (!normalized) {
        return { ok: false, message: 'Unsupported event status.' };
      }
      const target = events.find((item) => item.id === eventId);
      if (!target) {
        return { ok: false, message: 'Event record was not found.' };
      }

      setEvents((current) =>
        current.map((item) =>
          item.id === eventId
            ? { ...item, status: normalized, updatedAt: todayIsoDate() }
            : item,
        ),
      );

      const labelMap = {
        [EVENT_STATUSES.PUBLISHED]: 'published',
        [EVENT_STATUSES.DRAFT]: 'unpublished (moved to draft)',
        [EVENT_STATUSES.COMPLETED]: 'marked as completed',
      };
      const actionLabel = labelMap[normalized];

      setAdminActivity((current) => [
        {
          id: `act-event-status-${Date.now()}`,
          category: 'event',
          title: `Event ${actionLabel} (demo)`,
          description: `"${target.title}" is now ${normalized} in frontend state.`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);

      return {
        ok: true,
        message: `"${target.title}" was ${actionLabel} in temporary demo state.`,
      };
    },
    [currentRole, events],
  );

  const deleteEvent = useCallback(
    (eventId) => {
      if (!canAccessAdminPortal(currentRole)) {
        return {
          ok: false,
          message: 'Only authorized administrators may delete draft events.',
        };
      }
      const target = events.find((item) => item.id === eventId);
      if (!target) {
        return { ok: false, message: 'Event record was not found.' };
      }
      if (target.status !== EVENT_STATUSES.DRAFT) {
        return {
          ok: false,
          message: 'Only draft events can be deleted. Unpublish or archive non-draft events first.',
        };
      }

      setEvents((current) => current.filter((item) => item.id !== eventId));
      setAdminActivity((current) => [
        {
          id: `act-event-delete-${Date.now()}`,
          category: 'event',
          title: 'Draft event deleted (demo)',
          description: `Draft "${target.title}" was removed from temporary frontend state.`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);

      return {
        ok: true,
        message: `Draft event "${target.title}" was deleted from temporary demo state.`,
      };
    },
    [currentRole, events],
  );

  const createAnnouncement = useCallback(
    (data, initialStatus = ANNOUNCEMENT_STATUSES.DRAFT) => {
      if (!canAccessAdminPortal(currentRole)) {
        return {
          ok: false,
          message: 'Only authorized administrators may create announcements.',
        };
      }
      const normalizedStatus = normalizeAnnouncementStatus(initialStatus);
      const safeStatus =
        normalizedStatus === ANNOUNCEMENT_STATUSES.PUBLISHED
          ? ANNOUNCEMENT_STATUSES.PUBLISHED
          : ANNOUNCEMENT_STATUSES.DRAFT;

      const safeFields = {};
      EDITABLE_ANNOUNCEMENT_FIELDS.forEach((field) => {
        if (field === 'priority') {
          safeFields.priority = normalizeAnnouncementPriority(data?.priority) || 'NORMAL';
        } else {
          safeFields[field] =
            typeof data?.[field] === 'string' ? data[field].trim() : '';
        }
      });

      const today = todayIsoDate();
      if (safeStatus === ANNOUNCEMENT_STATUSES.PUBLISHED && !safeFields.publishedAt) {
        safeFields.publishedAt = today;
      }

      const newAnnouncement = {
        id: `announcement-demo-${Date.now()}`,
        ...safeFields,
        status: safeStatus,
        createdAt: today,
        updatedAt: today,
        isDemo: true,
      };

      setAnnouncements((current) => [newAnnouncement, ...current]);
      setAdminActivity((current) => [
        {
          id: `act-ann-create-${Date.now()}`,
          category: 'announcement',
          title:
            safeStatus === ANNOUNCEMENT_STATUSES.PUBLISHED
              ? 'Announcement published (demo)'
              : 'Announcement drafted (demo)',
          description: `"${newAnnouncement.title}" was saved as ${safeStatus} in frontend state.`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);

      return {
        ok: true,
        announcement: newAnnouncement,
        message:
          safeStatus === ANNOUNCEMENT_STATUSES.PUBLISHED
            ? `"${newAnnouncement.title}" was published and is now visible to members (demo state).`
            : `"${newAnnouncement.title}" was saved as a draft (administrator-only).`,
      };
    },
    [currentRole],
  );

  const updateAnnouncement = useCallback(
    (announcementId, updates) => {
      if (!canAccessAdminPortal(currentRole)) {
        return {
          ok: false,
          message: 'Only authorized administrators may edit announcements.',
        };
      }
      const target = announcements.find((item) => item.id === announcementId);
      if (!target) {
        return { ok: false, message: 'Announcement record was not found.' };
      }

      const safePatch = {};
      EDITABLE_ANNOUNCEMENT_FIELDS.forEach((field) => {
        if (Object.prototype.hasOwnProperty.call(updates || {}, field)) {
          if (field === 'priority') {
            safePatch.priority =
              normalizeAnnouncementPriority(updates.priority) || target.priority;
          } else {
            safePatch[field] =
              typeof updates[field] === 'string' ? updates[field].trim() : updates[field];
          }
        }
      });

      const updatedTitle = safePatch.title || target.title;
      setAnnouncements((current) =>
        current.map((item) =>
          item.id === announcementId
            ? { ...item, ...safePatch, updatedAt: todayIsoDate() }
            : item,
        ),
      );

      setAdminActivity((current) => [
        {
          id: `act-ann-edit-${Date.now()}`,
          category: 'announcement',
          title: 'Announcement updated (demo)',
          description: `Temporary frontend changes saved for "${updatedTitle}".`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);

      return {
        ok: true,
        message: `"${updatedTitle}" was updated in temporary demo state.`,
      };
    },
    [announcements, currentRole],
  );

  const setAnnouncementStatus = useCallback(
    (announcementId, nextStatus) => {
      if (!canAccessAdminPortal(currentRole)) {
        return {
          ok: false,
          message: 'Only authorized administrators may change announcement status.',
        };
      }
      const normalized = normalizeAnnouncementStatus(nextStatus);
      if (!normalized) {
        return { ok: false, message: 'Unsupported announcement status.' };
      }
      const target = announcements.find((item) => item.id === announcementId);
      if (!target) {
        return { ok: false, message: 'Announcement record was not found.' };
      }

      const today = todayIsoDate();
      setAnnouncements((current) =>
        current.map((item) => {
          if (item.id !== announcementId) return item;
          return {
            ...item,
            status: normalized,
            publishedAt:
              normalized === ANNOUNCEMENT_STATUSES.PUBLISHED && !item.publishedAt
                ? today
                : item.publishedAt,
            updatedAt: today,
          };
        }),
      );

      const labelMap = {
        [ANNOUNCEMENT_STATUSES.PUBLISHED]: 'published',
        [ANNOUNCEMENT_STATUSES.DRAFT]:
          target.status === ANNOUNCEMENT_STATUSES.ARCHIVED
            ? 'restored to draft'
            : 'unpublished (moved to draft)',
        [ANNOUNCEMENT_STATUSES.ARCHIVED]: 'archived',
      };
      const actionLabel = labelMap[normalized];

      setAdminActivity((current) => [
        {
          id: `act-ann-status-${Date.now()}`,
          category: 'announcement',
          title: `Announcement ${actionLabel} (demo)`,
          description: `"${target.title}" is now ${normalized} in frontend state.`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);

      return {
        ok: true,
        message: `"${target.title}" was ${actionLabel} in temporary demo state.`,
      };
    },
    [announcements, currentRole],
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
      events,
      announcements,
      promoteMemberToAdmin,
      revokeAdminRole,
      updateAdminMember,
      setAdminMemberStatus,
      createEvent,
      updateEvent,
      setEventStatus,
      deleteEvent,
      createAnnouncement,
      updateAnnouncement,
      setAnnouncementStatus,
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
      events,
      announcements,
      promoteMemberToAdmin,
      revokeAdminRole,
      updateAdminMember,
      setAdminMemberStatus,
      createEvent,
      updateEvent,
      setEventStatus,
      deleteEvent,
      createAnnouncement,
      updateAnnouncement,
      setAnnouncementStatus,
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
