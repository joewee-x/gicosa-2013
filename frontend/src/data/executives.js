export const EXECUTIVE_POSITION_DATA = Object.freeze([
  { name: 'President', singlePersonOffice: true },
  { name: 'Vice President', singlePersonOffice: true },
  { name: 'General Secretary', singlePersonOffice: true },
  { name: 'Assistant General Secretary', singlePersonOffice: false },
  { name: 'Financial Secretary', singlePersonOffice: true },
  { name: 'Treasurer', singlePersonOffice: true },
  { name: 'Public Relations Officer', singlePersonOffice: false },
  { name: 'Welfare Officer', singlePersonOffice: false },
  { name: 'Social Secretary', singlePersonOffice: false },
  { name: 'Provost', singlePersonOffice: true },
  { name: 'Other Executive Position', singlePersonOffice: false },
]);

export const EXECUTIVE_PUBLICATION_STATUS = Object.freeze({
  PUBLISHED: 'PUBLISHED',
  UNPUBLISHED: 'UNPUBLISHED',
});

export const INITIAL_EXECUTIVE_APPOINTMENTS = [
  {
    id: 'executive-demo-001',
    memberId: 'gicosa-demo-002',
    accountId: 'demo-user-01',
    position: 'President',
    biography: 'A fictional product design leader focused on accessible digital services and practical set-wide collaboration.',
    executivePhoto: '',
    message: 'Together, we can keep our shared history active and create useful opportunities for every set member.',
    termStart: '2026-01-01',
    termEnd: '2028-12-31',
    displayOrder: 1,
    status: EXECUTIVE_PUBLICATION_STATUS.PUBLISHED,
    isDemo: true,
  },
  {
    id: 'executive-demo-002',
    memberId: 'gicosa-demo-003',
    accountId: 'demo-user-02',
    position: 'General Secretary',
    biography: 'A fictional civil engineer interested in structured community projects and dependable set communications.',
    executivePhoto: '',
    message: '',
    termStart: '2026-01-01',
    termEnd: '2028-12-31',
    displayOrder: 2,
    status: EXECUTIVE_PUBLICATION_STATUS.PUBLISHED,
    isDemo: true,
  },
];
