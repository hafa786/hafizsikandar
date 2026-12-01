import { useEffect } from 'react';
import { PROJECTS } from '../AISection/projects';

type Project = (typeof PROJECTS)[number];

export default function CaseStudy({ project }: { project?: Project }) {
  useEffect(() => {
    document.title = `${project?.title ?? 'Case study unavailable'} | Hafiz Sikandar`;
  }, [project]);

  if (!project) {
    return (
      <main className="section">
        <div className="container case-study">
          <h1 className="section-title">Case study unavailable</h1>
          <a className="text-link" href="/#ai">Back to selected work</a>
        </div>
      </main>
    );
  }

  return (
    <main className="section">
      <article className="container case-study" aria-labelledby="case-study-title">
        <header className="case-header">
          <a className="text-link" href="/#ai">← Selected work</a>
          <p className="eyebrow">{project.company}</p>
          <h1 className="section-title" id="case-study-title">{project.title}</h1>
          <p className="case-outcome">{project.outcome}</p>
          <ul className="tags" aria-label="Technologies">
            {project.stack.map(item => <li key={item}>{item}</li>)}
          </ul>
        </header>
        <figure className="case-workflow">
          <figcaption className="case-workflow-caption">Illustrative workflow</figcaption>
          <ol className="case-flow-steps">
            {project.workflow.map(step => <li key={step}>{step}</li>)}
          </ol>
        </figure>
        <section className="case-section">
          <h2>The challenge</h2>
          <p>{project.problem}</p>
        </section>
        <section className="case-section">
          <h2>My role</h2>
          <p>{project.contribution}</p>
        </section>
        <section className="case-section">
          <h2>Engineering decision</h2>
          <p>{project.decision}</p>
          <p>{project.tradeoff}</p>
        </section>
        {project.reference && (
          <a className="text-link" href={project.reference.url}>{project.reference.label} ↗</a>
        )}
      </article>
    </main>
  );
}
