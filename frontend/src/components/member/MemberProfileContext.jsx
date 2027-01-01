import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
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
  COMMUNICATION_STATUSES,
  INITIAL_DEMO_COMMUNICATIONS,
} from '../../data/communications.js';
import {
  DEFAULT_NOTIFICATION_PREFERENCES,
  INITIAL_MEMBER_NOTIFICATIONS,
} from '../../data/notifications.js';
import {
  DEFAULT_ADMIN_SETTINGS,
} from '../../data/adminSettings.js';
import {
  INITIAL_EXECUTIVE_APPOINTMENTS,
} from '../../data/executives.js';
import {
  validateExecutiveAppointment,
  findAdminAccountForExecutive,
} from '../../utils/executiveHelpers.js';
import {
  canAccessAdminPortal,
  canAccessSuperAdminManagement,
  canPromoteToAdmin,
  canRevokeAdmin,
  normalizeRole,
} from '../../utils/roleAccess.js';
import { normalizeEventStatus } from '../../utils/eventHelpers.js';
import {
  normalizeAnnouncementPriority,
  normalizeAnnouncementStatus,
} from '../../utils/announcementHelpers.js';
import {
  COMMUNICATION_FORM_ACTIONS,
  calculateAudienceCount,
  canCancelScheduledCommunication,
  canDeleteCommunication,
  canEditCommunication,
  canSendCommunication,
  getAudienceSectors,
  getViewerSectors,
  isNotificationVisibleToMember,
  normalizeCommunicationPriority,
  pickCommunicationFields,
  validateCommunicationForm,
} from '../../utils/communicationHelpers.js';
import {
  pickAdminSettingsPatch,
  validateAdminSettings,
} from '../../utils/adminSettingsHelpers.js';

function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

let demoIdSequence = 0;
function nextDemoId(prefix) {
  demoIdSequence += 1;
  return `${prefix}-${Date.now()}-${demoIdSequence}`;
}

function buildNotificationFromCommunication(message) {
  return {
    id: nextDemoId('notif-comm'),
    sourceId: message.id,
    title: message.title,
    message: message.body,
    category: message.category,
    priority: message.priority,
    audience: message.audience,
    audienceGroup: message.audienceGroup || '',
    channel: message.channel,
    status: COMMUNICATION_STATUSES.SENT,
    createdAt: todayIsoDate(),
    read: false,
    sourceLabel: 'Demo Communications',
    isDemo: true,
  };
}

const MemberProfileContext = createContext(null);

export function MemberProfileProvider({ children }) {
  const [profile, setProfile] = useState(INITIAL_MEMBER_PROFILE);
  const [currentRole, setCurrentRole] = useState(DEFAULT_REGISTRATION_ROLE);
  const [adminUsers, setAdminUsers] = useState(INITIAL_ADMIN_DEMO_USERS);
  const [adminMembers, setAdminMembers] = useState(INITIAL_ADMIN_MEMBERS);
  const [adminActivity, setAdminActivity] = useState(INITIAL_ADMIN_ACTIVITY);
  const [executiveAppointments, setExecutiveAppointments] = useState(INITIAL_EXECUTIVE_APPOINTMENTS);
  const [archivedExecutives, setArchivedExecutives] = useState([]);
  const [events, setEvents] = useState(INITIAL_DEMO_EVENTS);
  const [announcements, setAnnouncements] = useState(INITIAL_DEMO_ANNOUNCEMENTS);
  const [communications, setCommunications] = useState(INITIAL_DEMO_COMMUNICATIONS);
  const [memberNotifications, setMemberNotifications] = useState(INITIAL_MEMBER_NOTIFICATIONS);
  const [notificationPreferences, setNotificationPreferences] = useState(
    DEFAULT_NOTIFICATION_PREFERENCES,
  );
  const [adminSettings, setAdminSettings] = useState(DEFAULT_ADMIN_SETTINGS);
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

  useEffect(() => {
    setAdminMembers((current) =>
      current.map((member) =>
        member.email?.toLocaleLowerCase() === profile.email?.toLocaleLowerCase()
          ? {
              ...member,
              photoPreview: profile.profileImage?.url || profile.photoPreview || '',
              profileImage: profile.profileImage || {
                url: '',
                publicId: '',
                updatedAt: '',
              },
            }
          : member,
      ),
    );
  }, [profile.email, profile.profileImage, profile.photoPreview]);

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

  const appointExecutive = useCallback(
    (updates) => {
      if (!canAccessSuperAdminManagement(currentRole)) {
        return { ok: false, message: 'Only SUPER_ADMIN may appoint executives.' };
      }
      const account = adminUsers.find((user) => user.id === updates.accountId);
      if (!account || account.role !== ROLES.ADMIN) {
        return { ok: false, message: 'Select an existing ADMIN account.' };
      }
      const member = adminMembers.find((item) =>
        item.email?.toLocaleLowerCase() === account.email?.toLocaleLowerCase(),
      );
      if (!member) {
        return { ok: false, message: 'The selected administrator does not have a linked member profile.' };
      }
      if (member.accountStatus === 'SUSPENDED') {
        return { ok: false, message: 'Suspended administrators cannot be appointed as executives.' };
      }

      const normalized = {
        memberId: member.id,
        position: updates.position || '',
        termStart: updates.termStart || '',
        termEnd: updates.termEnd || '',
        displayOrder: updates.displayOrder === '' ? '' : String(updates.displayOrder),
      };
      const errors = validateExecutiveAppointment(normalized, executiveAppointments);
      if (Object.keys(errors).length > 0) {
        return { ok: false, message: Object.values(errors)[0] };
      }

      const appointment = {
        id: `executive-${Date.now()}`,
        memberId: member.id,
        accountId: account.id,
        position: normalized.position,
        biography: String(updates.biography || '').trim(),
        executivePhoto: String(updates.executivePhoto || '').trim(),
        message: String(updates.message || '').trim(),
        termStart: normalized.termStart,
        termEnd: normalized.termEnd,
        displayOrder: Number(normalized.displayOrder) || 1,
        status: updates.status === 'PUBLISHED' ? 'PUBLISHED' : 'UNPUBLISHED',
        isDemo: true,
      };
      setExecutiveAppointments((current) => [...current, appointment]);
      setAdminActivity((current) => [
        {
          id: `act-executive-${Date.now()}`,
          category: 'role',
          title: 'Executive appointment created',
          description: `${account.fullName} was appointed as ${appointment.position} (fictional demo).`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);
      return { ok: true, message: `${account.fullName} was appointed as ${appointment.position}.` };
    },
    [adminMembers, adminUsers, currentRole, executiveAppointments],
  );

  const updateExecutive = useCallback(
    (appointmentId, updates) => {
      if (!canAccessSuperAdminManagement(currentRole)) {
        return { ok: false, message: 'Only SUPER_ADMIN may edit executives.' };
      }
      const target = executiveAppointments.find((appointment) => appointment.id === appointmentId);
      if (!target) return { ok: false, message: 'Executive appointment was not found.' };

      const normalized = {
        memberId: target.memberId,
        position: updates.position || target.position,
        termStart: updates.termStart ?? target.termStart,
        termEnd: updates.termEnd ?? target.termEnd,
        displayOrder: updates.displayOrder ?? target.displayOrder,
      };
      const errors = validateExecutiveAppointment(normalized, executiveAppointments, appointmentId);
      if (Object.keys(errors).length > 0) {
        return { ok: false, message: Object.values(errors)[0] };
      }
      const safePatch = {
        position: normalized.position,
        biography: String(updates.biography ?? target.biography).trim(),
        executivePhoto: String(updates.executivePhoto ?? target.executivePhoto).trim(),
        message: String(updates.message ?? target.message).trim(),
        termStart: normalized.termStart,
        termEnd: normalized.termEnd,
        displayOrder: Number(normalized.displayOrder) || 1,
        status: updates.status || target.status,
      };
      setExecutiveAppointments((current) =>
        current.map((appointment) =>
          appointment.id === appointmentId ? { ...appointment, ...safePatch } : appointment,
        ),
      );
      const account = findAdminAccountForExecutive(target.accountId, adminUsers);
      setAdminActivity((current) => [
        {
          id: `act-executive-edit-${Date.now()}`,
          category: 'role',
          title: 'Executive profile updated',
          description: `${account?.fullName || 'Executive'} profile was updated (fictional demo).`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);
      return { ok: true, message: 'Executive appointment was updated.' };
    },
    [adminUsers, currentRole, executiveAppointments],
  );

  const removeExecutive = useCallback(
    (appointmentId) => {
      if (!canAccessSuperAdminManagement(currentRole)) {
        return { ok: false, message: 'Only SUPER_ADMIN may remove executives.' };
      }
      const target = executiveAppointments.find((appointment) => appointment.id === appointmentId);
      if (!target) return { ok: false, message: 'Executive appointment was not found.' };
      const account = findAdminAccountForExecutive(target.accountId, adminUsers);
      const archived = { ...target, status: 'REMOVED', removedAt: todayIsoDate() };
      setExecutiveAppointments((current) =>
        current.filter((appointment) => appointment.id !== appointmentId),
      );
      setArchivedExecutives((current) => [archived, ...current]);
      setAdminActivity((current) => [
        {
          id: `act-executive-remove-${Date.now()}`,
          category: 'role',
          title: 'Executive appointment removed',
          description: `${account?.fullName || 'Executive'} was removed from ${target.position}. Their account role was preserved.`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);
      return { ok: true, message: 'Executive appointment removed. The account role was preserved.' };
    },
    [adminUsers, currentRole, executiveAppointments],
  );

  const updateProfileImage = useCallback((profileImage) => {
    setProfile((current) => ({
      ...current,
      profileImage: profileImage
        ? {
            url: profileImage.url || '',
            publicId: profileImage.publicId || '',
            updatedAt: profileImage.updatedAt || new Date().toISOString(),
          }
        : {
            url: '',
            publicId: '',
            updatedAt: new Date().toISOString(),
          },
      photoPreview: profileImage?.url || '',
    }));
    return {
      ok: true,
      message: profileImage
        ? 'Profile photograph saved to the frontend demo session.'
        : 'Profile photograph removed from the frontend demo session.',
    };
  }, []);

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
        id: `event-record-${Date.now()}`,
        ...safeFields,
        status: safeStatus,
        createdAt: today,
        updatedAt: today,
        // Admin-authored records are genuine portal content (not fictional seed
        // demo records) so published entries reach the public Events surface.
        isDemo: false,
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
            ? `"${newEvent.title}" was published and is now visible on the public Events page (/events), the homepage Upcoming section, and the member portal (demo state).`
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

  const createCommunication = useCallback(
    (data, action = 'DRAFT') => {
      if (!canAccessAdminPortal(currentRole)) {
        return {
          ok: false,
          message: 'Only authorized administrators may create communications.',
        };
      }

      if (!COMMUNICATION_FORM_ACTIONS.includes(action)) {
        return {
          ok: false,
          message: 'Unsupported communication action. Use DRAFT, SCHEDULE, or SEND.',
        };
      }

      const safeFields = pickCommunicationFields(data);
      const isSend = action === 'SEND';
      const isSchedule = action === 'SCHEDULE';
      const sectors = getAudienceSectors(adminMembers);
      const errors = validateCommunicationForm(
        isSend ? { ...safeFields, scheduledFor: '' } : safeFields,
        { requireSchedule: isSchedule, sectors },
      );
      if (Object.keys(errors).length > 0) {
        return {
          ok: false,
          message: Object.values(errors)[0],
          errors,
        };
      }

      safeFields.priority = normalizeCommunicationPriority(safeFields.priority);

      const today = todayIsoDate();
      const nowIso = new Date().toISOString().slice(0, 16);
      const status = isSend
        ? COMMUNICATION_STATUSES.SENT
        : isSchedule
          ? COMMUNICATION_STATUSES.SCHEDULED
          : COMMUNICATION_STATUSES.DRAFT;

      const targeted = calculateAudienceCount(
        safeFields.audience,
        safeFields.audienceGroup,
        adminMembers,
      );

      const simulatedDelivery = isSend
        ? {
            targeted,
            simulatedDelivered: targeted,
            simulatedFailed: 0,
            note: `Simulated ${safeFields.channel} delivery only — no external message was transmitted.`,
          }
        : null;

      const newMessage = {
        id: nextDemoId('comm-demo'),
        ...safeFields,
        status,
        createdAt: today,
        scheduledFor: isSchedule ? safeFields.scheduledFor : '',
        sentAt: isSend ? nowIso : '',
        simulatedDelivery,
        isDemo: true,
      };

      setCommunications((current) => [newMessage, ...current]);

      if (isSend && safeFields.channel === 'IN_APP') {
        setMemberNotifications((current) => [
          buildNotificationFromCommunication(newMessage),
          ...current,
        ]);
      }

      setAdminActivity((current) => [
        {
          id: nextDemoId('act-comm-create'),
          category: 'communication',
          title: isSend
            ? 'Message sent (simulated)'
            : isSchedule
              ? 'Message scheduled (demo)'
              : 'Message draft created (demo)',
          description: `"${newMessage.title}" (${newMessage.channel}, ${targeted} demo recipients).`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);

      return {
        ok: true,
        communication: newMessage,
        message: isSend
          ? `"${newMessage.title}" was marked SENT (simulated delivery to ${targeted} demo recipients — no real message sent).`
          : isSchedule
            ? `"${newMessage.title}" was scheduled for ${newMessage.scheduledFor} (simulation only).`
            : `"${newMessage.title}" was saved as a draft.`,
      };
    },
    [adminMembers, currentRole],
  );

  const updateCommunication = useCallback(
    (messageId, updates) => {
      if (!canAccessAdminPortal(currentRole)) {
        return {
          ok: false,
          message: 'Only authorized administrators may edit communication drafts.',
        };
      }
      const target = communications.find((item) => item.id === messageId);
      if (!target) {
        return { ok: false, message: 'Communication record was not found.' };
      }
      if (!canEditCommunication(target)) {
        return {
          ok: false,
          message: 'Only DRAFT messages can be edited. Sent, scheduled, or failed messages are read-only.',
        };
      }

      const safePatch = pickCommunicationFields(updates, { partial: true });
      const merged = { ...target, ...safePatch };
      const sectors = getAudienceSectors(adminMembers);
      const errors = validateCommunicationForm(merged, {
        requireSchedule: false,
        sectors,
      });
      if (Object.keys(errors).length > 0) {
        return {
          ok: false,
          message: Object.values(errors)[0],
          errors,
        };
      }

      const nextFields = pickCommunicationFields(merged);
      nextFields.priority = normalizeCommunicationPriority(nextFields.priority);

      setCommunications((current) =>
        current.map((item) =>
          item.id === messageId ? { ...item, ...nextFields } : item,
        ),
      );

      setAdminActivity((current) => [
        {
          id: nextDemoId('act-comm-edit'),
          category: 'communication',
          title: 'Message draft updated (demo)',
          description: `Temporary draft edits saved for "${nextFields.title}".`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);

      return {
        ok: true,
        message: `Draft "${nextFields.title}" was updated in temporary demo state.`,
      };
    },
    [adminMembers, communications, currentRole],
  );

  const sendCommunication = useCallback(
    (messageId) => {
      if (!canAccessAdminPortal(currentRole)) {
        return {
          ok: false,
          message: 'Only authorized administrators may simulate sending communications.',
        };
      }
      const target = communications.find((item) => item.id === messageId);
      if (!target) {
        return { ok: false, message: 'Communication record was not found.' };
      }
      if (!canSendCommunication(target)) {
        return {
          ok: false,
          message: 'Only DRAFT or SCHEDULED messages can be sent.',
        };
      }

      const sectors = getAudienceSectors(adminMembers);
      const errors = validateCommunicationForm(target, {
        requireSchedule: false,
        sectors,
      });
      if (Object.keys(errors).length > 0) {
        return {
          ok: false,
          message: Object.values(errors)[0],
          errors,
        };
      }

      const targeted = calculateAudienceCount(
        target.audience,
        target.audienceGroup,
        adminMembers,
      );
      const nowIso = new Date().toISOString().slice(0, 16);
      const sentMessage = {
        ...target,
        status: COMMUNICATION_STATUSES.SENT,
        scheduledFor: '',
        sentAt: nowIso,
        simulatedDelivery: {
          targeted,
          simulatedDelivered: targeted,
          simulatedFailed: 0,
          note: `Simulated ${target.channel} delivery only — no external message was transmitted.`,
        },
      };

      setCommunications((current) =>
        current.map((item) => (item.id === messageId ? sentMessage : item)),
      );

      if (target.channel === 'IN_APP') {
        setMemberNotifications((current) => [
          buildNotificationFromCommunication(sentMessage),
          ...current,
        ]);
      }

      setAdminActivity((current) => [
        {
          id: nextDemoId('act-comm-send'),
          category: 'communication',
          title: 'Message sent (simulated)',
          description: `"${target.title}" marked SENT (${target.channel}, ${targeted} demo recipients).`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);

      return {
        ok: true,
        message: `"${target.title}" marked SENT (simulated delivery to ${targeted} demo recipients — no real email, SMS, or WhatsApp was delivered).`,
      };
    },
    [adminMembers, communications, currentRole],
  );

  const scheduleCommunication = useCallback(
    (messageId, scheduledFor) => {
      if (!canAccessAdminPortal(currentRole)) {
        return {
          ok: false,
          message: 'Only authorized administrators may schedule communications.',
        };
      }
      const target = communications.find((item) => item.id === messageId);
      if (!target) {
        return { ok: false, message: 'Communication record was not found.' };
      }
      if (!canEditCommunication(target)) {
        return { ok: false, message: 'Only DRAFT messages can be scheduled.' };
      }

      const trimmedSchedule = typeof scheduledFor === 'string' ? scheduledFor.trim() : '';
      const sectors = getAudienceSectors(adminMembers);
      const errors = validateCommunicationForm(
        { ...target, scheduledFor: trimmedSchedule },
        { requireSchedule: true, sectors },
      );
      if (Object.keys(errors).length > 0) {
        return {
          ok: false,
          message: Object.values(errors)[0],
          errors,
        };
      }

      setCommunications((current) =>
        current.map((item) =>
          item.id === messageId
            ? {
                ...item,
                status: COMMUNICATION_STATUSES.SCHEDULED,
                scheduledFor: trimmedSchedule,
              }
            : item,
        ),
      );

      setAdminActivity((current) => [
        {
          id: nextDemoId('act-comm-sched'),
          category: 'communication',
          title: 'Message scheduled (demo)',
          description: `"${target.title}" scheduled for ${trimmedSchedule} (simulation only).`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);

      return {
        ok: true,
        message: `"${target.title}" was scheduled for ${trimmedSchedule} (simulated).`,
      };
    },
    [adminMembers, communications, currentRole],
  );

  const cancelScheduledCommunication = useCallback(
    (messageId) => {
      if (!canAccessAdminPortal(currentRole)) {
        return {
          ok: false,
          message: 'Only authorized administrators may cancel scheduled communications.',
        };
      }
      const target = communications.find((item) => item.id === messageId);
      if (!target) {
        return { ok: false, message: 'Communication record was not found.' };
      }
      if (!canCancelScheduledCommunication(target)) {
        return {
          ok: false,
          message: 'Only SCHEDULED messages can be cancelled.',
        };
      }

      setCommunications((current) =>
        current.map((item) =>
          item.id === messageId
            ? {
                ...item,
                status: COMMUNICATION_STATUSES.DRAFT,
                scheduledFor: '',
              }
            : item,
        ),
      );

      setAdminActivity((current) => [
        {
          id: nextDemoId('act-comm-cancel'),
          category: 'communication',
          title: 'Scheduled message cancelled (demo)',
          description: `"${target.title}" was returned to Draft status.`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);

      return {
        ok: true,
        message: `Scheduled message "${target.title}" was cancelled and returned to Draft.`,
      };
    },
    [communications, currentRole],
  );

  const deleteCommunication = useCallback(
    (messageId) => {
      if (!canAccessAdminPortal(currentRole)) {
        return {
          ok: false,
          message: 'Only authorized administrators may delete draft messages.',
        };
      }
      const target = communications.find((item) => item.id === messageId);
      if (!target) {
        return { ok: false, message: 'Communication record was not found.' };
      }
      if (!canDeleteCommunication(target)) {
        return {
          ok: false,
          message: 'Only DRAFT messages can be deleted.',
        };
      }

      setCommunications((current) => current.filter((item) => item.id !== messageId));
      setAdminActivity((current) => [
        {
          id: nextDemoId('act-comm-del'),
          category: 'communication',
          title: 'Draft message deleted (demo)',
          description: `Draft "${target.title}" was removed from temporary state.`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);

      return {
        ok: true,
        message: `Draft message "${target.title}" was deleted from temporary demo state.`,
      };
    },
    [communications, currentRole],
  );

  const markNotificationRead = useCallback(
    (notificationId) => {
      const viewerSectors = getViewerSectors(profile, adminMembers);
      setMemberNotifications((current) =>
        current.map((item) => {
          if (item.id !== notificationId) return item;
          if (!isNotificationVisibleToMember(item, currentRole, profile, viewerSectors)) return item;
          return { ...item, read: true };
        }),
      );
    },
    [adminMembers, currentRole, profile],
  );

  const markAllNotificationsRead = useCallback(() => {
    const viewerSectors = getViewerSectors(profile, adminMembers);
    setMemberNotifications((current) =>
      current.map((item) => {
        if (!isNotificationVisibleToMember(item, currentRole, profile, viewerSectors)) return item;
        return { ...item, read: true };
      }),
    );
  }, [adminMembers, currentRole, profile]);

  const updateNotificationPreferences = useCallback((nextPreferences) => {
    setNotificationPreferences({
      channels: {
        inApp: Boolean(nextPreferences?.channels?.inApp),
        email: Boolean(nextPreferences?.channels?.email),
        whatsapp: Boolean(nextPreferences?.channels?.whatsapp),
        sms: Boolean(nextPreferences?.channels?.sms),
      },
      categories: {
        generalAnnouncements: Boolean(nextPreferences?.categories?.generalAnnouncements),
        events: Boolean(nextPreferences?.categories?.events),
        welfare: Boolean(nextPreferences?.categories?.welfare),
        fellowshipUpdates: Boolean(nextPreferences?.categories?.fellowshipUpdates),
        importantNotices: Boolean(nextPreferences?.categories?.importantNotices),
      },
    });
    return {
      ok: true,
      message: 'Notification preferences saved to temporary demo state (no real delivery is controlled).',
    };
  }, []);

  const updateAdminSettings = useCallback(
    (updates) => {
      if (!canAccessAdminPortal(currentRole)) {
        return {
          ok: false,
          message: 'Only authorized administrators may update platform settings.',
        };
      }

      const safePatch = pickAdminSettingsPatch(updates);
      const merged = { ...adminSettings, ...safePatch };
      const errors = validateAdminSettings(merged);
      if (Object.keys(errors).length > 0) {
        return {
          ok: false,
          message: Object.values(errors)[0],
          errors,
        };
      }

      setAdminSettings(merged);
      if (Object.keys(safePatch).length > 0) {
        setAdminActivity((current) => [
          {
            id: nextDemoId('act-settings'),
            category: 'settings',
            title: 'Settings updated (demo)',
            description: 'Demonstration administrative settings updated in temporary frontend state.',
            timestamp: 'Just now',
            isDemo: true,
          },
          ...current,
        ]);
      }

      return {
        ok: true,
        message: 'Administrative settings saved to temporary demo state (not persisted to a backend).',
      };
    },
    [adminSettings, currentRole],
  );

  const resetAdminSettings = useCallback(() => {
    if (!canAccessAdminPortal(currentRole)) {
      return {
        ok: false,
        message: 'Only authorized administrators may reset platform settings.',
      };
    }

    setAdminSettings(DEFAULT_ADMIN_SETTINGS);
    setAdminActivity((current) => [
      {
        id: nextDemoId('act-settings-reset'),
        category: 'settings',
        title: 'Settings reset to defaults (demo)',
        description: 'Demonstration administrative settings restored to initial defaults.',
        timestamp: 'Just now',
        isDemo: true,
      },
      ...current,
    ]);

    return {
      ok: true,
      message: 'Administrative settings were reset to demonstration defaults.',
    };
  }, [currentRole]);

  const logReportExport = useCallback(
    (reportName, rowCount) => {
      if (!canAccessAdminPortal(currentRole)) return;
      const safeName = String(reportName || 'Report').slice(0, 80);
      setAdminActivity((current) => [
        {
          id: nextDemoId('act-report'),
          category: 'report',
          title: 'Report exported (CSV demo)',
          description: `Exported "${safeName}" (${Number(rowCount) || 0} fictional demo rows) to CSV.`,
          timestamp: 'Just now',
          isDemo: true,
        },
        ...current,
      ]);
    },
    [currentRole],
  );

  const value = useMemo(
    () => ({
      profile,
      setProfile,
      updateProfileImage,
      currentRole,
      setDemoRole,
      adminUsers,
      adminMembers,
      adminActivity,
      executiveAppointments,
      archivedExecutives,
      events,
      announcements,
      communications,
      memberNotifications,
      notificationPreferences,
      adminSettings,
      promoteMemberToAdmin,
      revokeAdminRole,
      appointExecutive,
      updateExecutive,
      removeExecutive,
      updateAdminMember,
      setAdminMemberStatus,
      createEvent,
      updateEvent,
      setEventStatus,
      deleteEvent,
      createAnnouncement,
      updateAnnouncement,
      setAnnouncementStatus,
      createCommunication,
      updateCommunication,
      sendCommunication,
      scheduleCommunication,
      cancelScheduledCommunication,
      deleteCommunication,
      markNotificationRead,
      markAllNotificationsRead,
      updateNotificationPreferences,
      updateAdminSettings,
      resetAdminSettings,
      logReportExport,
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
      updateProfileImage,
      currentRole,
      setDemoRole,
      adminUsers,
      adminMembers,
      adminActivity,
      executiveAppointments,
      archivedExecutives,
      events,
      announcements,
      communications,
      memberNotifications,
      notificationPreferences,
      adminSettings,
      promoteMemberToAdmin,
      revokeAdminRole,
      appointExecutive,
      updateExecutive,
      removeExecutive,
      updateAdminMember,
      setAdminMemberStatus,
      createEvent,
      updateEvent,
      setEventStatus,
      deleteEvent,
      createAnnouncement,
      updateAnnouncement,
      setAnnouncementStatus,
      createCommunication,
      updateCommunication,
      sendCommunication,
      scheduleCommunication,
      cancelScheduledCommunication,
      deleteCommunication,
      markNotificationRead,
      markAllNotificationsRead,
      updateNotificationPreferences,
      updateAdminSettings,
      resetAdminSettings,
      logReportExport,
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
