export default function NavBar() {
  return (
    <header className="site-header">
      <nav className="container site-nav" aria-label="Main navigation">
        <a className="site-mark" href="#top" aria-label="Hafiz Sikandar, top of page">HS_</a>
        <div className="site-nav-links">
          <a href="#ai">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
    </header>
  );
}
