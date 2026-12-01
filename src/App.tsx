import NavBar from './components/NavBar';
import Hero from './components/Hero';
import AISection from './components/AISection';
import { PROJECTS } from './components/AISection/projects';
import CaseStudy from './components/CaseStudy';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import { useScrollReveal } from './hooks/useScrollReveal';
import './App.css';

export default function App() {
  const mainRef = useScrollReveal();
  const workRoute = window.location.pathname.match(/^\/work\/([^/]+)\/?$/);
  const project = PROJECTS.find(({ slug }) => slug === workRoute?.[1]);

  return (
    <>
      <NavBar isCaseStudy={workRoute !== null} />
      {workRoute ? (
        <CaseStudy project={project} />
      ) : (
        <main ref={mainRef}>
          <Hero />
          <AISection />
          <ExperienceSection />
          <SkillsSection />
          <ContactSection />
        </main>
      )}
    </>
  );
}
