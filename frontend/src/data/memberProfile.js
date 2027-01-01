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
  profileImage: {
    url: '',
    publicId: '',
    updatedAt: '',
  },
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
    description: 'Identity and contact details',
    fields: ['fullName', 'nickname', 'whatsapp', 'alternativePhone', 'email', 'birthDay', 'birthMonth', 'maritalStatus', 'photoPreview'],
  },
  {
    id: 'location',
    label: 'Location',
    description: 'Current location and hometown',
    fields: ['city', 'stateCountry', 'hometown', 'lga'],
  },
  {
    id: 'career',
    label: 'Career and occupation',
    description: 'Work and employment',
    fields: ['occupation', 'workplace', 'employmentSector', 'businessDescription'],
  },
  {
    id: 'education',
    label: 'Education',
    description: 'Institution and qualification',
    fields: ['institution', 'course', 'qualification'],
  },
  {
    id: 'support',
    label: 'Supporting one another',
    description: 'Skills and opportunities',
    fields: ['supportOffer', 'opportunityNeeded'],
  },
  {
    id: 'privacy',
    label: 'Directory and privacy',
    description: 'Directory visibility preference',
    fields: ['directoryPreference'],
  },
];

export const PROFILE_SECTION_OPTIONS = PROFILE_SECTIONS.map(({ id, label, description }) => ({
  id,
  label,
  description,
}));
