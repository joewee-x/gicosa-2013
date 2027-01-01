import { PROFILE_SECTIONS } from '../data/memberProfile.js';

const REQUIRED_FIELDS = {
  personal: ['fullName', 'whatsapp', 'email'],
  location: ['city', 'stateCountry'],
  career: ['occupation', 'employmentSector'],
  education: [],
  support: [],
  privacy: [],
};

const OPTIONAL_FIELDS = {
  personal: ['nickname', 'alternativePhone', 'photoPreview', 'birthDay', 'birthMonth', 'maritalStatus'],
  location: ['hometown', 'lga'],
  career: ['workplace', 'businessDescription'],
  education: ['institution', 'course', 'qualification'],
  support: ['supportOffer', 'opportunityNeeded'],
  privacy: ['directoryPreference'],
};

export function getSectionCompletion(profile, sectionId) {
  const section = PROFILE_SECTIONS.find((item) => item.id === sectionId);
  if (!section) {
    return { percentage: 0, completed: 0, total: 0, missing: [] };
  }

  const required = REQUIRED_FIELDS[sectionId] || [];
  const optional = OPTIONAL_FIELDS[sectionId] || [];
  const conditionalOptional = sectionId === 'career' &&
    profile.employmentSector === 'Own business'
    ? ['businessDescription']
    : [];
  const countedOptional = optional.filter((field) => field !== 'businessDescription');
  const fields = [
    ...required.map((field) => ({ field, weight: 2 })),
    ...countedOptional.map((field) => ({ field, weight: 1 })),
    ...conditionalOptional.map((field) => ({ field, weight: 1 })),
  ];
  const totalWeight = fields.reduce((total, item) => total + item.weight, 0);
  const completedWeight = fields.reduce(
    (total, item) => total + (String(profile[item.field] || '').trim() ? item.weight : 0),
    0,
  );
  const percentage = totalWeight ? Math.round((completedWeight / totalWeight) * 100) : 0;
  const missing = fields
    .filter((item) => !String(profile[item.field] || '').trim())
    .map((item) => item.field);

  return {
    percentage,
    completed: fields.filter((item) => String(profile[item.field] || '').trim()).length,
    total: fields.length,
    missing,
  };
}

export function calculateProfileCompletion(profile) {
  const sections = PROFILE_SECTIONS.map((section) => {
    const completion = getSectionCompletion(profile, section.id);
    return { ...section, ...completion };
  });

  const importantFields = PROFILE_SECTIONS.flatMap((section) =>
    REQUIRED_FIELDS[section.id].map((field) => ({
      sectionId: section.id,
      field,
    })),
  );
  const importantCompleted = importantFields.filter(({ sectionId, field }) =>
    String(profile[field] || '').trim() &&
    (sectionId !== 'career' || field !== 'businessDescription'),
  ).length;
  const importantTotal = importantFields.length;

  let allFields = 0;
  let populatedFields = 0;
  sections.forEach((section) => {
    allFields += section.total;
    populatedFields += section.completed;
  });

  const percentage = importantCompleted === importantTotal
    ? Math.round((populatedFields / allFields) * 100)
    : Math.round((importantCompleted / importantTotal) * 92);

  return {
    percentage: Math.min(100, percentage),
    importantCompleted,
    importantTotal,
    sections,
  };
}
