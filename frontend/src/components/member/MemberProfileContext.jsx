import { createContext, useContext, useMemo, useState } from 'react';
import { INITIAL_MEMBER_PROFILE } from '../../data/memberProfile.js';

const MemberProfileContext = createContext(null);

export function MemberProfileProvider({ children }) {
  const [profile, setProfile] = useState(INITIAL_MEMBER_PROFILE);
  const [notifications, setNotifications] = useState({
    opportunities: true,
    communityUpdates: true,
  });

  const value = useMemo(
    () => ({ profile, setProfile, notifications, setNotifications }),
    [profile, notifications],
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
