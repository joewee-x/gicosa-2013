import { createContext, useContext, useMemo, useState } from 'react';
import { INITIAL_MEMBER_PROFILE } from '../../data/memberProfile.js';

const MemberProfileContext = createContext(null);

export function MemberProfileProvider({ children }) {
  const [profile, setProfile] = useState(INITIAL_MEMBER_PROFILE);
  const [notifications, setNotifications] = useState({
    opportunities: true,
    communityUpdates: true,
  });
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

  const value = useMemo(
    () => ({
      profile, setProfile, notifications, setNotifications,
      skills, setSkills, services, setServices, businesses, setBusinesses,
      supportRequests, setSupportRequests, mentorship, setMentorship,
      communitySupport, setCommunitySupport,
    }),
    [profile, notifications, skills, services, businesses, supportRequests, mentorship, communitySupport],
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
