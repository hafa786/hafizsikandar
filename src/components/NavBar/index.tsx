import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { id: 'ai', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function NavBar({ isCaseStudy }: { isCaseStudy: boolean }) {
  const header = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState(isCaseStudy ? 'ai' : '');

  useEffect(() => {
    if (isCaseStudy) return;

    const sections = LINKS
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    let frame = 0;

    function updateActiveSection() {
      frame = 0;
      const readingLine = (header.current?.getBoundingClientRect().bottom ?? 0) + 32;
      let active = '';

      for (const section of sections) {
        if (section.getBoundingClientRect().top > readingLine) break;
        active = section.id;
      }

      const pageHeight = document.documentElement.scrollHeight;
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= pageHeight - 2) {
        active = sections[sections.length - 1]?.id ?? active;
      }
      setActiveSection(active);
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateActiveSection);
    }

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [isCaseStudy]);

  const home = isCaseStudy ? '/' : '';

  return (
    <header className="site-header" ref={header}>
      <nav className="container site-nav" aria-label="Main navigation">
        <a className="site-mark" href={`${home}#top`} aria-label="Hafiz Sikandar, top of page">HS_</a>
        <div className="site-nav-links">
          {LINKS.map(({ id, label }) => (
            <a key={id} href={`${home}#${id}`} aria-current={activeSection === id ? 'location' : undefined}>
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
