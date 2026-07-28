export const profile = {
  name: 'Dipanjan Sengupta',
  title: 'Staff Architect & Engineering Lead',
  tagline: 'I design, code & scale secure distributed products—from architecture to production.',
  email: 'dipanjan.sen.gupta1993@gmail.com',
  phone: '+91 9674215876',
  linkedin: 'https://www.linkedin.com/in/dsg93/',
  github: 'https://github.com/DipanjanSG',
};

export const experience = [
  {
    company: 'Visual Assistance (V.I.S.I.S.T)', role: 'Staff Architect', period: 'Feb 2025 — Present',
    summary: 'Architected and led the flagship SaaS platform from inception, established engineering standards, built CI/CD on AWS, and helped deliver the first enterprise customer—contributing to 100% revenue growth and the company’s first funding round.',
    tags: ['Node.js', 'React', 'MongoDB', 'AWS', 'Docker', 'Jenkins']
  },
  {
    company: 'SUBEX', role: 'Technical Manager & Architect', period: 'Jun 2023 — Jan 2025',
    summary: 'Led the evolution of a telecom platform serving 50+ enterprise clients, scaled traffic by 20×, established 99.99% availability, reduced infrastructure cost by up to 50%, and cut query costs by up to 90%.',
    tags: ['Kubernetes', 'Kafka', 'PostgreSQL', 'ArgoCD', 'Helm', 'Apache NiFi']
  },
  {
    company: 'DealerSocket', role: 'Senior Software Engineer', period: '2020 — 2023',
    summary: 'Developed microservices and frontend modules for the Inventory+ automotive SaaS platform, implemented OpenID Connect authentication, and mentored engineers while supporting 95% client retention.',
    tags: ['Java', 'React', 'Perl', 'OIDC', 'Microservices']
  },
  {
    company: 'Amadeus', role: 'Senior Software Engineer', period: '2019 — 2020',
    summary: 'Built REST services, booking and payment modules, and customized workflows for airline enterprise clients, earning recognition for service across 32 customers.',
    tags: ['Node.js', 'Java', 'Groovy', 'REST', 'Payments']
  },
  {
    company: 'Infosys', role: 'Technical Analyst', period: '2015 — 2019',
    summary: 'Built web applications for IPTV and set-top-box platforms and created a video-frame ROI utility that improved customer sales by 22%.',
    tags: ['Python', 'Video Processing', 'Web Applications']
  }
];

export const skillGroups = [
  { title: 'Architecture & Design', skills: ['Distributed Systems', 'HLD / LLD', 'Domain-Driven Design', 'Event-Driven Architecture', 'ADRs', 'High Availability', 'Low Latency', 'Resilience', 'Fault Tolerance'] },
  { title: 'Backend Engineering', skills: ['Java', 'Spring Boot', 'Node.js', 'Express', 'Go', 'Rust', 'C++', 'C#', 'Python', 'Django', 'FastAPI', 'Gin', 'Axum', 'Rocket'] },
  { title: 'Frontend, Desktop & Mobile', skills: ['React', 'Next.js', 'Angular', 'React Native', 'Kotlin', 'Android', 'WPF', 'WinUI 3', 'Tailwind CSS', 'Material UI'] },
  { title: 'Cloud & DevOps', skills: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'Helm', 'ArgoCD', 'Jenkins', 'Ansible', 'Nginx', 'HAProxy', 'Prometheus', 'Grafana'] },
  { title: 'Data & Messaging', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Cassandra', 'Redis', 'Kafka', 'Elasticsearch', 'Apache NiFi', 'Apache Spark', 'Apache Druid', 'Apache Ignite', 'Dagster'] },
  { title: 'Security', skills: ['Authentication', 'Encryption', 'Hashing', 'Salting', 'Peppering', 'Threat Modelling', 'OpenID Connect', 'TLS / SSL'] }
];

export const achievements = [
  ['Subex R&R Award', '2024', 'Recognized for delivering well-architected features with minimal defects.'],
  ['DealerSocket Star of the Month', '2022', 'Recognized for mentoring junior engineers and maximizing team velocity.'],
  ['Infosys Edison Excellence Award', '2016', 'Created a utility for identifying regions of interest in video frames.'],
  ['TechGig Coding Competition', '2016', 'Finalist in a national coding competition.'],
  ['Final-Year Project', '2015', 'Second place for distributed-system design in a cross-platform environment.']
];
