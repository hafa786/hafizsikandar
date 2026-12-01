export default function ContactSection() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container" data-reveal="">
        <h2 className="section-title" id="contact-title">Get in <span>touch</span></h2>
        <p>I’m open to software engineering roles, AI consulting, and projects involving generative AI.</p>
        <a className="button button-primary" href="mailto:hafizm.shehzad@gmail.com">hafizm.shehzad@gmail.com</a>
        <ul className="contact-links">
          <li><a href="tel:+358442467713">+358 44 246 7713</a></li>
          <li><a href="https://github.com/hafa786" target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href="https://www.linkedin.com/in/hafiz-sikandar/" target="_blank" rel="noreferrer">LinkedIn</a></li>
        </ul>
      </div>
    </section>
  );
}
