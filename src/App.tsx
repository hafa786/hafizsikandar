import NavBar from './components/NavBar';
import Hero from './components/Hero';
import AISection from './components/AISection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import { useScrollReveal } from './hooks/useScrollReveal';
import './App.css';

export default function App() {
  const mainRef = useScrollReveal();

  return (
    <>
      <NavBar />
      <main ref={mainRef}>
        <Hero />
        <AISection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </>
  );
}
