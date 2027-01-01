export const INITIAL_MEMBER_PROFILE = {
  fullName: 'Adaeze Okafor',
  nickname: 'Ada',
  whatsapp: '+234 801 234 5678',
  alternativePhone: '',
  email: 'adaeze@example.com',
  birthDay: '14',
  birthMonth: 'October',
  maritalStatus: 'Married',
  photoPreview: '',
  city: 'Jos',
  stateCountry: 'Plateau, Nigeria',
  hometown: '',
  lga: '',
  occupation: 'Education consultant',
  workplace: '',
  employmentSector: 'Private company',
  businessDescription: '',
  institution: 'University of Jos',
  course: 'Accounting',
  qualification: 'BSc',
  supportOffer: '',
  opportunityNeeded: '',
  directoryPreference: 'directory',
  visibility: 'basic',
};

export const PROFILE_SECTIONS = [
  {
    id: 'personal',
    label: 'Personal information',
    fields: ['fullName', 'nickname', 'whatsapp', 'alternativePhone', 'email', 'birthDay', 'birthMonth', 'maritalStatus', 'photoPreview'],
  },
  {
    id: 'location',
    label: 'Location',
    fields: ['city', 'stateCountry', 'hometown', 'lga'],
  },
  {
    id: 'career',
    label: 'Career and occupation',
    fields: ['occupation', 'workplace', 'employmentSector', 'businessDescription'],
  },
  {
    id: 'education',
    label: 'Education',
    fields: ['institution', 'course', 'qualification'],
  },
  {
    id: 'support',
    label: 'Supporting one another',
    fields: ['supportOffer', 'opportunityNeeded'],
  },
  {
    id: 'privacy',
    label: 'Directory and privacy',
    fields: ['directoryPreference'],
  },
];
