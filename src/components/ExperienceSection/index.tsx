import { JOBS } from './jobs';

const VISIBLE_BULLETS = 3;

export default function ExperienceSection() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <h2 className="section-title" id="experience-title">Work <span>experience</span></h2>
        <ol className="timeline">
          {JOBS.map(job => {
            const summary = job.bullets.slice(0, VISIBLE_BULLETS);
            const additionalDetails = job.bullets.slice(VISIBLE_BULLETS);

            return (
              <li className={job.highlight ? 'timeline-item timeline-item-current' : 'timeline-item'} key={`${job.company}-${job.period}`}>
                <article className="experience-card" data-reveal="">
                  <header className="experience-heading">
                    <div>
                      <h3>{job.title}</h3>
                      <p className="experience-company">{job.company}</p>
                    </div>
                    <p className="experience-meta">
                      <span>{job.period}</span>
                      <span>{job.location}</span>
                    </p>
                  </header>
                  <ul className="experience-bullets">
                    {summary.map(bullet => <li key={bullet}>{bullet}</li>)}
                  </ul>
                  {additionalDetails.length > 0 && (
                    <details className="experience-details">
                      <summary>
                        <span className="read-more">Read more<span className="sr-only"> about {job.company}</span></span>
                        <span className="read-less">Read less<span className="sr-only"> about {job.company}</span></span>
                      </summary>
                      <ul className="experience-bullets">
                        {additionalDetails.map(bullet => <li key={bullet}>{bullet}</li>)}
                      </ul>
                    </details>
                  )}
                  <ul className="tags" aria-label="Technologies">
                    {job.stack.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
