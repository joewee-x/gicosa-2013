import {
  ADMIN_SETTINGS_BOOLEAN_FIELDS,
  EDITABLE_ADMIN_SETTINGS_FIELDS,
} from '../data/adminSettings.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_CHANNELS = new Set(['IN_APP', 'EMAIL', 'WHATSAPP', 'SMS']);
const VALID_VISIBILITIES = new Set(['private', 'basic', 'extended']);

export function isSafeHttpUrl(url) {
  const trimmed = String(url || '').trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Allowlist sanitizer for admin settings patches.
 * Ignores unknown keys, trims strings, and strictly coerces boolean fields.
 */
export function pickAdminSettingsPatch(updates = {}) {
  const patch = {};
  if (!updates || typeof updates !== 'object') return patch;

  EDITABLE_ADMIN_SETTINGS_FIELDS.forEach((field) => {
    if (!Object.prototype.hasOwnProperty.call(updates, field)) return;
    const value = updates[field];
    if (ADMIN_SETTINGS_BOOLEAN_FIELDS.includes(field)) {
      patch[field] = typeof value === 'boolean' ? value : value === 'true';
    } else {
      patch[field] = typeof value === 'string' ? value.trim() : '';
    }
  });

  return patch;
}

export function validateAdminSettings(settings = {}) {
  const errors = {};

  const name = String(settings.associationName || '').trim();
  const abbr = String(settings.associationAbbreviation || '').trim();
  const email = String(settings.contactEmail || '').trim();
  const website = String(settings.website || '').trim();

  if (!name) errors.associationName = 'Association name is required.';
  if (!abbr) errors.associationAbbreviation = 'Association abbreviation is required.';
  if (!email) errors.contactEmail = 'Contact email placeholder is required.';
  else if (!EMAIL_PATTERN.test(email)) errors.contactEmail = 'Enter a valid email address.';

  if (website && !isSafeHttpUrl(website)) {
    errors.website = 'Website must be a valid http:// or https:// URL.';
  }

  if (!VALID_CHANNELS.has(settings.defaultChannel)) {
    errors.defaultChannel = 'Select a supported default communication channel.';
  }

  if (!VALID_VISIBILITIES.has(settings.defaultDirectoryVisibility)) {
    errors.defaultDirectoryVisibility = 'Select a supported default directory visibility.';
  }

  return errors;
}
