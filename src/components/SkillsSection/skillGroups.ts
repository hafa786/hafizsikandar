interface SkillGroup {
  label: string;
  items: string[];
  accent: string;
}

export const SKILL_GROUPS: SkillGroup[] = [
  { label: 'Languages', accent: '#ff6b6b', items: ['Python', 'GoLang', 'TypeScript', 'JavaScript', 'PHP', 'C++', 'Java', 'C'] },
  { label: 'Frontend', accent: '#ffd93d', items: ['React', 'NextJs', 'Angular', 'VueJs', 'NestJs', 'HTML5', 'CSS3', 'Bootstrap'] },
  { label: 'Backend & APIs', accent: '#6bcb77', items: ['Django', 'Flask', 'Spring Boot', 'NodeJs', 'RESTful APIs', 'Microservices', 'GraphQL'] },
  { label: 'Cloud & DevOps', accent: '#4d96ff', items: ['AWS (EC2, S3, ALB, ECR)', 'CloudTrail', 'CloudWatch', 'Google Cloud', 'Docker', 'Kubernetes', 'CDK', 'CI/CD', 'Git'] },
  { label: 'Databases', accent: '#c77dff', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'DuckDB', 'Oracle', 'NoSQL'] },
];
