import { SKILL_GROUPS } from './skillGroups';

export default function SkillsSection() {
  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <h2 className="section-title" id="skills-title">Skills &amp; <span>stack</span></h2>
        <div className="card-grid skills-grid">
          {SKILL_GROUPS.map(group => (
            <article className="skill-card" data-reveal="" key={group.label}>
              <h3 style={{ color: group.accent }}>{group.label}</h3>
              <ul className="tags">
                {group.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
          <article className="skill-card" data-reveal="">
            <h3>Education</h3>
            <dl className="education-list">
              <div>
                <dt>M.Sc. Computer Science</dt>
                <dd>LUT University, Finland · 2016–2020</dd>
              </div>
              <div>
                <dt>B.Sc. Computer Science</dt>
                <dd>University of Lahore · 2009–2014</dd>
              </div>
            </dl>
          </article>
          <article className="skill-card" data-reveal="">
            <h3>Spoken languages</h3>
            <dl className="language-list">
              <div><dt>Urdu</dt><dd>Native</dd></div>
              <div><dt>English</dt><dd>B2 Professional</dd></div>
              <div><dt>Finnish</dt><dd>B1 Basic</dd></div>
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}
