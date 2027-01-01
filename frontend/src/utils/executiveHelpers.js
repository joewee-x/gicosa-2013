import { EXECUTIVE_POSITION_DATA, EXECUTIVE_PUBLICATION_STATUS } from '../data/executives.js';
import { ROLES } from '../data/roles.js';

export function findMemberForExecutive(memberId, adminMembers = []) {
  return adminMembers.find((member) => member.id === memberId) || null;
}

export function findAdminAccountForExecutive(accountId, adminUsers = []) {
  return adminUsers.find((account) => account.id === accountId) || null;
}

export function getEligibleExecutiveAdmins(adminUsers = []) {
  return adminUsers.filter((account) =>
    account.role === ROLES.ADMIN &&
    !account.isProtectedSuperAdmin &&
    account.accountStatus !== 'SUSPENDED',
  );
}

export function positionForName(positionName) {
  return EXECUTIVE_POSITION_DATA.find((position) => position.name === positionName) || null;
}

export function validateExecutiveAppointment(formData, appointments = [], existingId = null) {
  const errors = {};
  if (!formData.memberId) errors.memberId = 'Select an existing ADMIN account.';
  if (!formData.position?.trim()) errors.position = 'Select an executive position.';
  if (formData.termStart && formData.termEnd && formData.termEnd < formData.termStart) {
    errors.termEnd = 'Term end date must be on or after the term start date.';
  }
  if (formData.displayOrder !== '' && (!Number.isInteger(Number(formData.displayOrder)) || Number(formData.displayOrder) < 1)) {
    errors.displayOrder = 'Display order must be a positive whole number.';
  }

  if (formData.memberId && formData.position) {
    const duplicateMember = appointments.find((appointment) =>
      appointment.id !== existingId &&
      appointment.memberId === formData.memberId &&
      appointment.position === formData.position &&
      appointment.status !== 'REMOVED',
    );
    if (duplicateMember) {
      errors.memberId = 'This administrator already holds this executive position.';
    }

    const position = positionForName(formData.position);
    if (position?.singlePersonOffice) {
      const occupied = appointments.find((appointment) =>
        appointment.id !== existingId &&
        appointment.position === formData.position &&
        appointment.status !== 'REMOVED',
      );
      if (occupied) {
        errors.position = `${formData.position} is a single-person office and is already occupied.`;
      }
    }
  }

  return errors;
}

export function getPublicExecutives(executives = [], adminMembers = [], adminUsers = []) {
  return executives
    .filter((appointment) =>
      appointment.status === EXECUTIVE_PUBLICATION_STATUS.PUBLISHED &&
      appointment.status !== 'REMOVED',
    )
    .map((appointment) => {
      const account = findAdminAccountForExecutive(appointment.accountId, adminUsers);
      const member = findMemberForExecutive(appointment.memberId, adminMembers);
      if (!account || account.role !== ROLES.ADMIN) return null;
      if (!member || member.accountStatus === 'SUSPENDED') return null;
      return {
        ...appointment,
        fullName: member.fullName || account.fullName,
        photoPreview: appointment.executivePhoto ||
          member.profileImage?.url ||
          member.photoPreview ||
          '',
        occupation: member.occupation || '',
        city: member.city || '',
        stateCountry: member.stateCountry || '',
      };
    })
    .filter(Boolean)
    .sort((a, b) => {
      const orderDifference = (Number(a.displayOrder) || 999) - (Number(b.displayOrder) || 999);
      return orderDifference !== 0
        ? orderDifference
        : String(a.fullName).localeCompare(String(b.fullName));
    });
}
