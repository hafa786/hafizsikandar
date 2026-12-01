const PROJECTS = [
  {
    company: 'Hassean Health Ltd.',
    title: 'AI health assistant',
    problem: 'Bring voice AI and LLMs together in a production health assistant.',
    contribution: 'Owned the architecture, built the backend and AI integrations, and set up AWS deployment.',
    outcome: 'Delivered a production-ready assistant that connects voice interactions with AI-powered workflows.',
    workflow: ['Voice input', 'AI assistant', 'Health workflows'],
    stack: ['Go', 'Python', 'Claude', 'ElevenLabs', 'MCP', 'AWS'],
  },
  {
    company: 'FIMM · University of Helsinki',
    title: 'FinnGen analysis tooling',
    problem: 'Support complex genomic data workflows for a national research programme.',
    contribution: 'Built analysis tools and AI agents with a bioscientist and standardized workloads on Docker and Kubernetes.',
    outcome: 'Improved portability and deployment consistency across local and cloud environments.',
    workflow: ['Genomic data', 'Analysis tools', 'Research workflows'],
    stack: ['Python', 'C++', 'Rust', 'Docker', 'Google Cloud', 'Kubernetes'],
  },
];

export default function AISection() {
  return (
    <section className="section work-section" id="ai" aria-labelledby="work-title">
      <div className="container">
        <h2 className="section-title" id="work-title">Selected <span>work</span></h2>
        <div className="card-grid project-grid">
          {PROJECTS.map(project => (
            <article className="project-card" data-reveal="" key={project.title}>
              <div className="project-visual" aria-hidden="true">
                <div className="project-flow">
                  {project.workflow.map(step => <span key={step}>{step}</span>)}
                </div>
              </div>
              <div className="project-content">
                <p className="eyebrow">{project.company}</p>
                <h3>{project.title}</h3>
                <p>{project.problem}</p>
                <dl className="project-details">
                  <div>
                    <dt>My role</dt>
                    <dd>{project.contribution}</dd>
                  </div>
                  <div>
                    <dt>Outcome</dt>
                    <dd>{project.outcome}</dd>
                  </div>
                </dl>
                <ul className="tags" aria-label="Technologies">
                  {project.stack.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
