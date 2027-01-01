function cleanText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function cleanEntries(entries, fields) {
  if (!Array.isArray(entries)) return [];
  return entries
    .map((entry) => Object.fromEntries(fields.map((field) => [field, cleanText(entry?.[field])])))
    .filter((entry) => Object.values(entry).some(Boolean));
}

export function projectDirectoryMember(member) {
  if (!member || member.directoryVisibility === 'private') return null;
  if (!['basic', 'extended'].includes(member.directoryVisibility)) return null;
  if (member.suspended === true || member.isSuspended === true) return null;
  const accountStatus = String(member.accountStatus || member.status || '').trim().toUpperCase();
  if (['SUSPENDED', 'INACTIVE', 'DISABLED', 'REMOVED'].includes(accountStatus)) return null;

  const fields = member.directoryFields || {};
  const projected = {
    id: member.id,
    fullName: cleanText(member.fullName),
    currentCity: cleanText(member.currentCity),
    currentStateCountry: cleanText(member.currentStateCountry),
    occupation: cleanText(member.occupation),
    photoPreview: cleanText(member.profileImage?.url || member.photoPreview),
  };

  if (fields.nickname) projected.nickname = cleanText(member.nickname);
  if (fields.employmentSector) projected.employmentSector = cleanText(member.employmentSector);
  if (fields.description) projected.description = cleanText(member.description);
  if (fields.skills) projected.skills = cleanEntries(member.skills, ['name', 'category']);
  if (fields.services) projected.services = cleanEntries(member.services, ['title', 'description', 'category', 'experience']);

  if (fields.business && member.business && typeof member.business === 'object') {
    projected.business = Object.fromEntries(
      ['name', 'category', 'description', 'products', 'location']
        .map((key) => [key, cleanText(member.business[key])])
        .filter(([, value]) => value),
    );
  }

  if (fields.education && member.education && typeof member.education === 'object') {
    projected.education = Object.fromEntries(
      ['institution', 'course', 'qualification']
        .map((key) => [key, cleanText(member.education[key])])
        .filter(([, value]) => value),
    );
  }

  return projected;
}

export function getDirectoryVisibleMembers(members) {
  return members.map(projectDirectoryMember).filter(Boolean);
}
