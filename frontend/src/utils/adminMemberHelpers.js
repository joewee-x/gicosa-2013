import { ACCOUNT_STATUSES } from '../data/adminMembers.js';
import { calculateProfileCompletion } from './profileCompletion.js';

export const PROFILE_FIELD_LABELS = Object.freeze({
  fullName: 'Full name',
  nickname: 'School nickname',
  whatsapp: 'WhatsApp number',
  alternativePhone: 'Alternative phone',
  email: 'Email address',
  birthDay: 'Birth day',
  birthMonth: 'Birth month',
  maritalStatus: 'Marital status',
  photoPreview: 'Profile photo',
  city: 'Current city/town',
  stateCountry: 'Current state/country',
  hometown: 'Hometown',
  lga: 'Local Government Area',
  occupation: 'Occupation',
  workplace: 'Workplace',
  employmentSector: 'Employment sector',
  businessDescription: 'Business description',
  institution: 'Institution',
  course: 'Course',
  qualification: 'Qualification',
});

export function getFieldLabel(fieldKey) {
  return PROFILE_FIELD_LABELS[fieldKey] || fieldKey;
}

export function getMemberCompletionSummary(member) {
  const completion = calculateProfileCompletion(member);
  const isComplete = completion.importantCompleted === completion.importantTotal;
  const completedSections = completion.sections.filter((section) => {
    const requiredMissing = section.missing.filter(
      (key) => !['nickname', 'alternativePhone', 'photoPreview', 'workplace', 'businessDescription'].includes(key),
    );
    return requiredMissing.length === 0;
  });
  const missingSections = completion.sections.filter(
    (section) => !completedSections.some((item) => item.id === section.id),
  );

  return {
    ...completion,
    isComplete,
    statusLabel: isComplete ? 'Complete' : 'Incomplete',
    completedSections,
    missingSections,
  };
}

export function computeAdminMemberStats(members = []) {
  const total = members.length;
  let active = 0;
  let suspended = 0;
  let complete = 0;
  let incomplete = 0;

  members.forEach((member) => {
    if (member.accountStatus === ACCOUNT_STATUSES.SUSPENDED) {
      suspended += 1;
    } else {
      active += 1;
    }

    const summary = getMemberCompletionSummary(member);
    if (summary.isComplete) {
      complete += 1;
    } else {
      incomplete += 1;
    }
  });

  const now = new Date();
  const thirtyDaysAgo = new Date(now);
  thirtyDaysAgo.setDate(now.getDate() - 30);

  const recentCount = members.filter((member) => {
    const date = new Date(member.registeredAt);
    return !Number.isNaN(date.getTime()) && date >= thirtyDaysAgo;
  }).length;

  return {
    total,
    active,
    suspended,
    complete,
    incomplete,
    recentCount,
    completePercent: total ? Math.round((complete / total) * 100) : 0,
    activePercent: total ? Math.round((active / total) * 100) : 0,
  };
}

export function matchesAdminMemberSearch(member, rawQuery) {
  const query = String(rawQuery || '').trim().toLocaleLowerCase();
  if (!query) return true;

  const searchable = [
    member.fullName,
    member.nickname,
    member.email,
    member.city,
    member.stateCountry,
    member.occupation,
    member.businessName,
    member.workplace,
  ];

  return searchable.some((value) => String(value || '').toLocaleLowerCase().includes(query));
}

export function filterAdminMembers(members, filters) {
  const {
    search = '',
    status = 'ALL',
    completion = 'ALL',
    location = 'ALL',
    sector = 'ALL',
  } = filters || {};

  return members.filter((member) => {
    if (!matchesAdminMemberSearch(member, search)) {
      return false;
    }
    if (status !== 'ALL' && member.accountStatus !== status) {
      return false;
    }
    if (completion !== 'ALL') {
      const summary = getMemberCompletionSummary(member);
      if (completion === 'COMPLETE' && !summary.isComplete) return false;
      if (completion === 'INCOMPLETE' && summary.isComplete) return false;
    }
    if (location !== 'ALL') {
      const state = String(member.stateCountry || '').split(',')[0].trim();
      if (member.city !== location && state !== location && member.stateCountry !== location) {
        return false;
      }
    }
    if (sector !== 'ALL' && member.employmentSector !== sector) {
      return false;
    }
    return true;
  });
}

export function getMemberLocationOptions(members = []) {
  const cities = new Set();
  const states = new Set();
  members.forEach((member) => {
    if (member.city) cities.add(member.city);
    if (member.stateCountry) {
      states.add(member.stateCountry.split(',')[0].trim());
    }
  });
  return {
    cities: [...cities].sort((a, b) => a.localeCompare(b)),
    states: [...states].sort((a, b) => a.localeCompare(b)),
  };
}

export function getMemberSectorOptions(members = []) {
  return [...new Set(members.map((member) => member.employmentSector).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b),
  );
}

export function validateAdminMemberForm(values) {
  const errors = {};
  const email = String(values.email || '').trim();
  const whatsapp = String(values.whatsapp || '').trim();
  const normalizedPhone = whatsapp.replace(/[()\s.-]/g, '');

  if (!String(values.fullName || '').trim()) {
    errors.fullName = 'Full name is required.';
  }
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!whatsapp) {
    errors.whatsapp = 'WhatsApp number is required.';
  } else if (!normalizedPhone.startsWith('+') || !/^\+[1-9]\d{6,14}$/.test(normalizedPhone)) {
    errors.whatsapp = 'Use international format beginning with + and country code.';
  }
  if (!String(values.city || '').trim()) {
    errors.city = 'Current city/town is required.';
  }
  if (!String(values.stateCountry || '').trim()) {
    errors.stateCountry = 'Current state/country is required.';
  }
  if (!String(values.occupation || '').trim()) {
    errors.occupation = 'Occupation is required.';
  }
  if (!String(values.employmentSector || '').trim()) {
    errors.employmentSector = 'Employment sector is required.';
  }

  return errors;
}

export function getInitials(name) {
  return String(name || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}
