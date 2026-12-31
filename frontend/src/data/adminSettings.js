import { SITE_CONFIG } from './siteConfig.js';

export const EDITABLE_ADMIN_SETTINGS_FIELDS = Object.freeze([
  'associationName',
  'associationAbbreviation',
  'associationSetLabel',
  'description',
  'contactEmail',
  'location',
  'website',
  'defaultChannel',
  'defaultNotifyInApp',
  'defaultNotifyEmail',
  'defaultNotifyWhatsapp',
  'defaultNotifySms',
  'defaultDirectoryVisibility',
  'registrationOpen',
  'profileCompletionReminders',
  'compactTables',
]);

export const ADMIN_SETTINGS_BOOLEAN_FIELDS = Object.freeze([
  'defaultNotifyInApp',
  'defaultNotifyEmail',
  'defaultNotifyWhatsapp',
  'defaultNotifySms',
  'registrationOpen',
  'profileCompletionReminders',
  'compactTables',
]);

/**
 * Demonstration-only default settings using the existing GICOSA identity.
 * Official contact email, address, and website remain explicit placeholders
 * pending confirmation from association leadership.
 */
export const DEFAULT_ADMIN_SETTINGS = Object.freeze({
  associationName: `${SITE_CONFIG.name} — Set 2013`,
  associationAbbreviation: SITE_CONFIG.name,
  associationSetLabel: 'Set 2013',
  description:
    'Frontend demonstration portal for the GICOSA Set 2013 alumni association. Replace with approved official association copy.',
  contactEmail: 'placeholder@example.com',
  location: 'Official location pending confirmation',
  website: 'https://example.com',
  defaultChannel: 'IN_APP',
  defaultNotifyInApp: true,
  defaultNotifyEmail: true,
  defaultNotifyWhatsapp: false,
  defaultNotifySms: false,
  defaultDirectoryVisibility: 'basic',
  registrationOpen: true,
  profileCompletionReminders: true,
  compactTables: false,
});
