interface Project {
  slug: string;
  company: string;
  title: string;
  problem: string;
  contribution: string;
  outcome: string;
  decision: string;
  tradeoff: string;
  workflow: string[];
  stack: string[];
  reference?: { label: string; url: string };
}

export const PROJECTS: Project[] = [
  {
    slug: 'ai-health-assistant',
    company: 'Hassean Health Ltd.',
    title: 'AI health assistant',
    problem: 'Bring voice AI and large language models together in a health assistant that can run in production.',
    contribution: 'I owned the architecture and delivery, built backend services in Go and Python, and integrated the AI capabilities with a Next.js and TypeScript frontend. I also set up containerized deployments and monitoring on AWS.',
    outcome: 'Delivered a production-ready assistant that connects voice interactions with AI-powered workflows.',
    decision: 'Use Model Context Protocol (MCP) to connect AI workflows with external systems through a common integration interface.',
    tradeoff: 'A common interface gives integrations a consistent boundary. It also adds a layer to deploy and monitor alongside the application services.',
    workflow: ['Voice input', 'AI assistant', 'Health workflows'],
    stack: ['Go', 'Python', 'Claude', 'ElevenLabs', 'MCP', 'AWS'],
  },
  {
    slug: 'finngen-analysis-tooling',
    company: 'FIMM · University of Helsinki',
    title: 'FinnGen analysis tooling',
    problem: 'Support complex genomic data workflows for a national research programme.',
    contribution: 'I developed analysis tools and worked with a bioscientist to build AI-assisted workflows. I also designed Kubernetes environments on Google Cloud and containerized workloads with Docker.',
    outcome: 'Improved portability and deployment consistency across local and cloud environments.',
    decision: 'Package analysis workloads in Docker and run them on Kubernetes in Google Cloud so the same containers can be used during local development and deployment.',
    tradeoff: 'Containerizing the workloads makes their dependencies easier to reproduce. Managing a Kubernetes environment adds infrastructure work alongside development of the research tools.',
    workflow: ['Genomic data', 'Analysis tools', 'Research workflows'],
    stack: ['Python', 'C++', 'Rust', 'Docker', 'Google Cloud', 'Kubernetes'],
    reference: { label: 'About the FinnGen research programme', url: 'https://www.finngen.fi/en/about-finngen' },
  },
];
