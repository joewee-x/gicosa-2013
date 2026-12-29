import { useEffect } from 'react';
import HeroSection from './HeroSection.jsx';
import HighlightsStrip from './HighlightsStrip.jsx';
import FoundationSection from './FoundationSection.jsx';
import PrincipalSection from './PrincipalSection.jsx';
import PresidentSection from './PresidentSection.jsx';
import MissionVisionSection from './MissionVisionSection.jsx';
import NetworkSection from './NetworkSection.jsx';
import ArchivesSection from './ArchivesSection.jsx';
import GatheringsSection from './GatheringsSection.jsx';
import { SITE_CONFIG } from '../../data/siteConfig.js';

function HomePage() {
  useEffect(() => {
    document.title = `Home | ${SITE_CONFIG.name}`;
  }, []);

  return (
    <>
      <HeroSection />
      <HighlightsStrip />
      <FoundationSection />
      <PrincipalSection />
      <PresidentSection />
      <MissionVisionSection />
      <NetworkSection />
      <ArchivesSection />
      <GatheringsSection />
    </>
  );
}

export default HomePage;
