export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container">
        <p className="eyebrow">Available for opportunities</p>
        <h1 id="hero-title">Hafiz <span>Sikandar</span></h1>
        <p className="hero-role">Senior Software Engineer &amp; AI Specialist</p>
        <p className="hero-intro">
          I build and ship production software, with 9+ years of experience across Finland and beyond.
          My current focus is generative AI, LLM integration, and AI agent systems.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#ai">View selected work</a>
          <a className="button button-secondary" href="#contact">Get in touch</a>
          <a className="button cv-link" href="/hafiz-sikandar-cv.pdf" download>Download CV <span aria-hidden="true">↓</span></a>
        </div>
        <p className="hero-location">Based in Vantaa, Finland</p>
      </div>
    </section>
  );
}
