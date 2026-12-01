interface Job {
  title: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  stack: string[];
  highlight?: boolean;
}

export const JOBS: Job[] = [
  {
    title: 'Senior Software Consultant',
    company: 'Hassean Health Ltd.',
    period: 'Sep 2025 – Sep 2026',
    location: 'Helsinki, Finland (Remote)',
    highlight: true,
    bullets: [
      'Own the end-to-end technical development of an AI-powered health assistant, including architecture, engineering decisions, implementation, deployment, and production delivery.',
      'Architect and develop scalable backend services using Go and Python, integrated with a Next.js and TypeScript frontend to deliver a modern full-stack healthcare platform.',
      'Build AI-powered capabilities using Large Language Models (LLMs), AI agents, and Model Context Protocol (MCP) to connect intelligent workflows with external systems and services.',
      'Design and operate cloud-native infrastructure on AWS using Kubernetes, Docker, EC2, ALB, S3, ECR, Secrets Manager, CloudWatch, and CloudTrail to support scalable and observable production workloads.',
      'Own and automate CI/CD pipelines, maintaining consistent containerized environments from local development through production deployment.',
      'Drive technical architecture and product direction, translating product requirements into scalable software designs while remaining hands-on with implementation and delivery.',
      'Take full ownership of the software development lifecycle, from architecture and development to infrastructure, deployment, monitoring, and continuous improvement.',
      'Bridge AI, backend, frontend, and cloud engineering to deliver a production-ready intelligent healthcare product with a unified technical architecture.',
    ],
    stack: ['Claude LLM', 'Elevenlabs LLM', 'AI Agents', 'MCP', 'Python', 'NextJs', 'TypeScript', 'Docker', 'AWS'],
  },
  {
    title: 'Senior Software Engineer',
    company: 'FIMM – Helsinki University',
    period: 'Mar 2025 – Aug 2025',
    location: 'Helsinki, Finland (on-site)',
    bullets: [
      'Developed and enhanced biomedical software for a national genomics programme, building analysis tools to support complex genomic data workflows.',
      'Designed and implemented cloud-native Kubernetes environments on Google Cloud, containerizing services with Docker to ensure consistent execution across local and production environments.',
      'Built and maintained scalable cloud infrastructure using Google Kubernetes Engine (GKE), Cloud SQL, Spanner, Secret Manager, IAM, VPC, and Cloud Load Balancing.',
      'Developed full-stack functionality using Python, C++, and Rust for backend and analysis workloads, with React and TypeScript powering frontend applications.',
      'Developed and trained AI agents for specialized biomedical analysis workflows, collaborating directly with a bioscientist to translate complex domain knowledge into practical AI-assisted solutions.',
      'Improved application portability and deployment consistency by standardizing workloads around Docker containers and Kubernetes-based infrastructure.',
      'Collaborated across engineering and scientific domains to transform genomics requirements into maintainable, production-ready software and analysis capabilities.'
    ],
    stack: ['AI Agents', 'Python', 'Flask', 'MongoDB', 'PostgreSQL', 'DuckDB', 'C++', 'React', 'VueJs', 'Google Cloud', 'Kubernetes'],
  },
  {
    title: 'Full Stack Developer',
    company: 'Blueprint Genetics Oy',
    period: 'May 2022 – Feb 2025',
    location: 'Espoo, Finland (hybrid)',
    bullets: [
      'Designed and delivered a centralized Customer Identity and Access Management (CIAM) solution on AWS, replacing application-specific authentication with a scalable shared authentication and authorization service.',
      'Developed and shipped full-stack product features using Go, Java/Spring Boot, Python, PHP, React, TypeScript, and modern API-driven architectures.',
      'Contributed to software and cloud architecture, designing scalable solutions with AWS, Kubernetes, Docker, and AWS CDK as part of an agile engineering team.',
      'Built reusable libraries and shared components to reduce duplicated development effort and improve consistency across applications.',
      'Implemented and maintained backend services, REST APIs, database integrations, and frontend functionality across production systems.',
      'Improved deployment and infrastructure workflows by collaborating closely with the Cloud team on Kubernetes, containerization, CI/CD, and AWS infrastructure.',
      'Tested, deployed, and maintained production applications, supporting reliable releases and improving overall software quality.',
      'Owned features from design through production, collaborating across engineering and cloud teams to turn product requirements into scalable, maintainable solutions.'
    ],
    stack: ['GoLang', 'Python', 'React', 'Angular', 'NextJs', 'NestJs', 'MongoDB', 'PostgreSQL', 'AWS', 'Kubernetes'],
  },
  {
    title: 'Software Engineer',
    company: 'Dream Broker Oy',
    period: 'Aug 2019 – Apr 2022',
    location: 'Helsinki, Finland (on-site)',
    bullets: [
      'Developed and maintained a production video communication platform, delivering new features and improving existing functionality across the software stack.',
      'Built full-stack features across backend and frontend systems using Java/Spring Boot, Python, PHP, React, Angular, Vue.js, and modern web technologies.',
      'Introduced live-streaming capabilities to the video communication platform, expanding the product’s real-time video functionality.',
      'Developed and integrated backend services and APIs while working with PostgreSQL and MySQL to support reliable, data-driven application features.',
      'Improved software quality and maintainability by applying Test-Driven Development (TDD), automated testing, and clean-code practices throughout development.',
      'Deployed and maintained containerized applications using Docker, Kubernetes, and AWS, supporting consistent development and production environments.',
      'Collaborated within a cross-functional engineering team to troubleshoot production issues, maintain existing services, and deliver new product capabilities.'
    ],
    stack: ['PHP', 'Python', 'React', 'Angular', 'NextJs', 'Java Spring Boot', 'AWS', 'Docker'],
  },
  {
    title: 'Full Stack Developer',
    company: 'HeyDay Oy',
    period: 'Apr 2018 – Mar 2019',
    location: 'Helsinki, Finland (on-site)',
    bullets: [
      'Designed and developed REST APIs and microservices, building scalable backend functionality across multiple application services.',
      'Built full-stack application features using Python/Flask, Node.js, Java/Spring Boot, PHP, Angular, Vue.js, and MySQL.',
      'Developed backend services and integrations using multiple technology stacks to support evolving product and business requirements.',
      'Contributed to AWS and DevOps architecture, supporting application deployment, infrastructure configuration, and reliable development environments.',
      'Built data-processing workflows for data parsing, manipulation, analytics, and visualization to transform application data into usable insights.',
      'Optimized application resource handling by working on system memory management and backend performance-related functionality.',
      'Maintained and supported production applications, troubleshooting technical issues and implementing fixes to improve application reliability.',
      'Tested applications and documented defects, producing clear issue reports to support faster troubleshooting and software quality improvements.',
    ],
    stack: ['Python', 'Flask', 'NodeJs', 'Angular', 'VueJs', 'PHP', 'Java Spring Boot', 'MySQL'],
  },
  {
    title: 'Back-End Developer',
    company: 'EHeaven Oy',
    period: 'Feb 2017 – May 2018',
    location: 'Helsinki, Finland (on-site)',
    bullets: [
      'Backend development with PHP/Symfony, MongoDB, MySQL',
      'Unit testing with PhpUnit, DevOps technologies',
    ],
    stack: ['PHP', 'Symfony', 'MySQL', 'MongoDB', 'AngularJs', 'Java Spring Boot', 'Jenkins'],
  },
];
