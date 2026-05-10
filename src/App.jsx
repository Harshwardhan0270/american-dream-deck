import { useScrollSection } from './hooks/useScrollSection';
import { NAV_SECTIONS } from './data/content';

import LoadingScreen from './components/LoadingScreen';
import Navigation from './components/Navigation';
import HeroSection from './sections/HeroSection';
import WhySection from './sections/WhySection';
import RetailSection from './sections/RetailSection';
import LuxurySection from './sections/LuxurySection';
import DiningSection from './sections/DiningSection';
import AttractionsSection from './sections/AttractionsSection';
import EventsSection from './sections/EventsSection';
import LeasingSection from './sections/LeasingSection';
import SponsorshipSection from './sections/SponsorshipSection';
import ContactSection from './sections/ContactSection';
import FooterSection from './sections/FooterSection';

const SECTION_IDS = NAV_SECTIONS.map((s) => s.id);

export default function App() {
  const { activeSection, scrollTo } = useScrollSection(SECTION_IDS);

  return (
    <>
      <LoadingScreen />
      <Navigation activeSection={activeSection} scrollTo={scrollTo} />
      <main>
        <HeroSection scrollTo={scrollTo} />
        <WhySection />
        <RetailSection scrollTo={scrollTo} />
        <LuxurySection scrollTo={scrollTo} />
        <DiningSection scrollTo={scrollTo} />
        <AttractionsSection scrollTo={scrollTo} />
        <EventsSection scrollTo={scrollTo} />
        <LeasingSection scrollTo={scrollTo} />
        <SponsorshipSection scrollTo={scrollTo} />
        <ContactSection />
      </main>
      <FooterSection scrollTo={scrollTo} />
    </>
  );
}
