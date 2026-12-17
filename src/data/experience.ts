export interface Experience {
  id: string;
  role: string;
  company: string;
  /** Short company name for tight spaces (optional). */
  shortName?: string;
  period: string;
  description: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: '1',
    role: 'Senior Software Engineer',
    company: 'Techlogix Pakistan (Pvt.) Ltd.',
    shortName: 'Techlogix',
    period: 'Feb 2026 - Present',
    description: [
      'Developing and maintaining enterprise-scale features for the SECP LEAP project using Angular and TypeScript.',
      'Designing and implementing scalable, responsive, user-friendly interfaces following modern frontend architecture and best practices.',
      'Integrating RESTful APIs and collaborating with backend engineers to deliver secure, reliable, end-to-end solutions.',
      'Optimizing application performance, reducing load times and improving responsiveness by up to 20%.',
      'Collaborating with cross-functional teams in an Agile/Scrum environment.',
    ],
    technologies: ['Angular', 'TypeScript', 'RESTful APIs', 'Agile', 'Scrum'],
  },
  {
    id: '2',
    role: 'Full-Stack Engineer',
    company: 'iENGINEERING (Pvt.) Ltd.',
    shortName: 'iENGINEERING',
    period: 'Mar 2024 - Feb 2026',
    description: [
      'Led frontend development of Transconomy Roadmap, an asset management platform, building interactive dashboards for asset visualization, performance analysis and geospatial data, while contributing to backend development using NestJS.',
      'Designed and developed a full-stack AI-powered chatbot using React.js, NestJS, LangGraph and AWS Bedrock, enabling real-time conversations, LLM integration and tool-based AI interactions.',
      'Developed and integrated scalable RESTful APIs using NestJS for secure data processing, authentication and third-party service integrations.',
      'Built reusable, responsive UI components using styled-components for consistent experiences across devices.',
      'Implemented unit testing, system testing and continuous integration practices to improve reliability and ensure stable deployments.',
      'Optimized API response times by 20% and frontend performance by 25% (optimized rendering, lazy loading, code splitting), and implemented efficient Amazon S3 multipart upload strategies for large-scale files.',
      'Integrated Amazon Cognito for secure authentication and user access management.',
      'Used Azure DevOps for source control, sprint planning and work-item tracking in an Agile/Scrum environment, collaborating with UI/UX designers, QA engineers, backend developers and product stakeholders.',
    ],
    technologies: [
      'React.js',
      'Next.js',
      'Angular',
      'React Bootstrap',
      'NestJS',
      'LangGraph',
      'AWS Bedrock',
      'Amazon S3',
      'Amazon Cognito',
      'styled-components',
      'Azure DevOps',
    ],
  },
  {
    id: '3',
    role: 'Full-Stack Engineer',
    company: 'Fusion Startup Engineering Studio (Pvt.) Ltd. (formerly NOVA)',
    shortName: 'Fusion Startup Engineering Studio',
    period: 'Feb 2022 - Mar 2024',
    description: [
      'Developed responsive web and mobile applications using React.js, Angular and React Native, translating Figma/Adobe XD designs into reusable, pixel-perfect UI components.',
      'Built scalable Single Page Applications (SPAs) with efficient state management and optimized rendering, using Material UI, SASS and styled-components.',
      'Developed features for Thrift, a second-hand product price recommendation platform, and Resurgence, a novel-reading application with a mobile interface and author dashboard.',
      'Integrated Firebase Authentication, Realtime Database, Cloud Storage, RESTful APIs and third-party libraries for secure authentication and real-time data synchronization.',
      'Developed backend services using Node.js and Express.js with MySQL and MongoDB, and improved frontend performance by 40% through optimization and lazy loading.',
      'Implemented Jest and Cypress testing, tracked user behavior with Amplitude Analytics, and managed Git, Bitbucket, JIRA and CI/CD pipelines.',
      'Collaborated with UK-based product and engineering teams, designers and stakeholders in an Agile environment.',
    ],
    technologies: [
      'React.js',
      'Angular',
      'React Native',
      'Node.js',
      'Express.js',
      'MySQL',
      'MongoDB',
      'Firebase',
      'Material UI',
      'SASS',
      'styled-components',
      'Jest',
      'Cypress',
      'Amplitude Analytics',
      'Bitbucket',
      'JIRA',
    ],
  },
];
