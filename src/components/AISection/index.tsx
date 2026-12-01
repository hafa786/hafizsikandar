import { PROJECTS } from './projects';

export default function AISection() {
  return (
    <section className="section work-section" id="ai" aria-labelledby="work-title">
      <div className="container">
        <h2 className="section-title" id="work-title">Selected <span>work</span></h2>
        <div className="card-grid project-grid">
          {PROJECTS.map(project => (
            <article className="project-card" data-reveal="" key={project.slug}>
              <div className="project-visual" aria-hidden="true">
                <div className="project-flow">
                  {project.workflow.map(step => <span key={step}>{step}</span>)}
                </div>
              </div>
              <div className="project-content">
                <p className="eyebrow">{project.company}</p>
                <h3>{project.title}</h3>
                <p className="project-outcome">{project.outcome}</p>
                <ul className="tags" aria-label="Technologies">
                  {project.stack.map(item => <li key={item}>{item}</li>)}
                </ul>
                <a className="text-link project-link" href={`/work/${project.slug}`}>
                  View case study<span className="sr-only"> for {project.title}</span> <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
