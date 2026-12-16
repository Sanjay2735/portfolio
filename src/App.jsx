import { useEffect } from 'react';
import Hero from './components/Hero';
import SelectedWorkSection from './components/SelectedWorkSection';
import ExpertiseProcessSection from './components/ExpertiseProcessSection';
import SkillsShowcaseSection from './components/SkillsShowcaseSection';
import EditorialShowcaseSection from './components/EditorialShowcaseSection';
import ServiceShowcaseSection from './components/ServiceShowcaseSection';
import FooterSection from './components/FooterSection';
import useScrollReveal from './hooks/useScrollReveal';
import { portfolio } from './data/portfolioData';
import './components/PortfolioSections.css';

export default function App() {
  useScrollReveal();

  useEffect(() => {
    document.title = `${portfolio.profile.firstName} ${portfolio.profile.lastName} — ${portfolio.profile.role}`;
  }, []);

  return (
    <>
      <Hero />
      <SelectedWorkSection />
      <ExpertiseProcessSection />
      <SkillsShowcaseSection />
      <EditorialShowcaseSection />
      <ServiceShowcaseSection />
      <FooterSection />
    </>
  );
}
