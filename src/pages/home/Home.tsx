import { lazy, Suspense } from 'react';
import ContactMe from '../../components/contactMe/ContactMe';
import Experience from '../../components/experience/Experience';
import Footer from '../../components/footer/Footer';
import HeroSection from '../../components/heroSection/HeroSection';
import Projects from '../../components/projects/Projects';
import SkillSection from '../../components/skillSection/SkillSection';
import UsesSection from '../../components/uses/UsesSection';

const AnalyticsSection = lazy(
  () => import('../../components/analyticsSection/AnalyticsSection'),
);

export default function Home() {
  return (
    <div className="home-container">
      <HeroSection />
      <SkillSection />
      <Experience />
      <Projects />
      <UsesSection />
      <Suspense fallback={null}>
        <AnalyticsSection />
      </Suspense>
      <ContactMe />
      <Footer />
    </div>
  );
}
