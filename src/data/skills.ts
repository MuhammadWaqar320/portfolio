/** Card titles follow the resume's skill categories (a few small ones are merged into one card). */
export type SkillCategory =
  | 'Programming Languages'
  | 'Frontend'
  | 'Backend Development'
  | 'Generative & Agentic AI'
  | 'Databases & ORMs'
  | 'Cloud & Deployment'
  | 'DevOps & CI/CD'
  | 'Testing & Quality Assurance'
  | 'Tools & Methodologies'
  | 'Professional Skills';

export interface Skill {
  name: string;
  category: SkillCategory;
  /** Key in `ICON_MAP` (react-icons/si brand logo) or `LUCIDE_ICON_MAP` (neutral icon). */
  iconName: string;
  /** Soft skills / methodologies render as plain chips (small icon, no white logo tile). */
  plain?: boolean;
}

/** Skill names are exactly as listed in the resume. */
export const skills: Skill[] = [
  // Programming Languages
  { name: 'JavaScript', category: 'Programming Languages', iconName: 'SiJavascript' },
  { name: 'TypeScript', category: 'Programming Languages', iconName: 'SiTypescript' },
  { name: 'Python', category: 'Programming Languages', iconName: 'SiPython' },
  { name: 'C', category: 'Programming Languages', iconName: 'SiC' },
  { name: 'C++', category: 'Programming Languages', iconName: 'SiCplusplus' },

  // Frontend Development + State Management
  { name: 'React.js', category: 'Frontend', iconName: 'SiReact' },
  { name: 'Next.js', category: 'Frontend', iconName: 'SiNextdotjs' },
  { name: 'Angular', category: 'Frontend', iconName: 'SiAngular' },
  { name: 'React Native', category: 'Frontend', iconName: 'SiReact' },
  { name: 'HTML5', category: 'Frontend', iconName: 'SiHtml5' },
  { name: 'CSS3', category: 'Frontend', iconName: 'SiCss' },
  { name: 'SASS/SCSS', category: 'Frontend', iconName: 'SiSass' },
  { name: 'Styled Components', category: 'Frontend', iconName: 'SiStyledcomponents' },
  { name: 'React Bootstrap', category: 'Frontend', iconName: 'SiReactbootstrap' },
  { name: 'Material UI (MUI)', category: 'Frontend', iconName: 'SiMui' },
  { name: 'Tailwind CSS', category: 'Frontend', iconName: 'SiTailwindcss' },
  { name: 'Redux', category: 'Frontend', iconName: 'SiRedux' },
  { name: 'Redux Toolkit (RTK)', category: 'Frontend', iconName: 'SiRedux' },
  { name: 'Micro Frontend', category: 'Frontend', iconName: 'Blocks' },

  // Backend Development
  { name: 'Node.js', category: 'Backend Development', iconName: 'SiNodedotjs' },
  { name: 'Express.js', category: 'Backend Development', iconName: 'SiExpress' },
  { name: 'NestJS', category: 'Backend Development', iconName: 'SiNestjs' },
  { name: 'RESTful APIs', category: 'Backend Development', iconName: 'ApiIcon' },
  { name: 'Swagger', category: 'Backend Development', iconName: 'SiSwagger' },
  { name: 'GraphQL', category: 'Backend Development', iconName: 'SiGraphql' },
  { name: 'Socket.IO', category: 'Backend Development', iconName: 'SiSocketdotio' },
  { name: 'Webhooks', category: 'Backend Development', iconName: 'Webhook' },
  { name: 'RabbitMQ', category: 'Backend Development', iconName: 'SiRabbitmq' },

  // Generative & Agentic AI
  { name: 'Generative AI (GenAI)', category: 'Generative & Agentic AI', iconName: 'Sparkles' },
  { name: 'Large Language Models (LLMs)', category: 'Generative & Agentic AI', iconName: 'Brain' },
  { name: 'AI Chatbots', category: 'Generative & Agentic AI', iconName: 'MessageSquare' },
  { name: 'LangGraph', category: 'Generative & Agentic AI', iconName: 'SiLangchain' },
  { name: 'AI Agent Workflows', category: 'Generative & Agentic AI', iconName: 'Workflow' },
  { name: 'Tool Calling', category: 'Generative & Agentic AI', iconName: 'Wrench' },
  { name: 'AI Coding Assistants', category: 'Generative & Agentic AI', iconName: 'Bot' },
  { name: 'Cursor', category: 'Generative & Agentic AI', iconName: 'SiCursor' },
  { name: 'Claude Code', category: 'Generative & Agentic AI', iconName: 'SiClaude' },

  // Databases & Data Storage + ORMs & ODMs
  { name: 'PostgreSQL', category: 'Databases & ORMs', iconName: 'SiPostgresql' },
  { name: 'MySQL', category: 'Databases & ORMs', iconName: 'SiMysql' },
  { name: 'MongoDB', category: 'Databases & ORMs', iconName: 'SiMongodb' },
  { name: 'Firebase Firestore', category: 'Databases & ORMs', iconName: 'SiFirebase' },
  { name: 'DynamoDB', category: 'Databases & ORMs', iconName: 'Database' },
  { name: 'Microsoft SQL Server', category: 'Databases & ORMs', iconName: 'Database' },
  { name: 'Redis', category: 'Databases & ORMs', iconName: 'SiRedis' },
  { name: 'Prisma', category: 'Databases & ORMs', iconName: 'SiPrisma' },
  { name: 'Sequelize', category: 'Databases & ORMs', iconName: 'SiSequelize' },
  { name: 'Mongoose', category: 'Databases & ORMs', iconName: 'SiMongoose' },
  { name: 'TypeORM', category: 'Databases & ORMs', iconName: 'SiTypeorm' },

  // Cloud Services & Deployment
  { name: 'AWS S3', category: 'Cloud & Deployment', iconName: 'Cloud' },
  { name: 'AWS Bedrock', category: 'Cloud & Deployment', iconName: 'Cloud' },
  { name: 'AWS Cognito', category: 'Cloud & Deployment', iconName: 'Cloud' },
  { name: 'Firebase Authentication', category: 'Cloud & Deployment', iconName: 'SiFirebase' },
  { name: 'Firebase Cloud Storage', category: 'Cloud & Deployment', iconName: 'SiFirebase' },
  { name: 'Heroku', category: 'Cloud & Deployment', iconName: 'Server' },
  { name: 'Netlify', category: 'Cloud & Deployment', iconName: 'SiNetlify' },
  { name: 'Vercel', category: 'Cloud & Deployment', iconName: 'SiVercel' },

  // Version Control & CI/CD + Messaging & Containerization
  { name: 'Git', category: 'DevOps & CI/CD', iconName: 'SiGit' },
  { name: 'GitHub', category: 'DevOps & CI/CD', iconName: 'SiGithub' },
  { name: 'Bitbucket', category: 'DevOps & CI/CD', iconName: 'SiBitbucket' },
  { name: 'AWS CodeCommit', category: 'DevOps & CI/CD', iconName: 'Cloud' },
  { name: 'Bitbucket Pipelines', category: 'DevOps & CI/CD', iconName: 'SiBitbucket' },
  { name: 'AWS CodePipeline', category: 'DevOps & CI/CD', iconName: 'Cloud' },
  { name: 'CI/CD', category: 'DevOps & CI/CD', iconName: 'Infinity' },
  { name: 'Docker', category: 'DevOps & CI/CD', iconName: 'SiDocker' },

  // Testing & Quality Assurance
  { name: 'Jest', category: 'Testing & Quality Assurance', iconName: 'SiJest' },
  { name: 'Mocha', category: 'Testing & Quality Assurance', iconName: 'SiMocha' },
  { name: 'Chai', category: 'Testing & Quality Assurance', iconName: 'SiChai' },
  { name: 'Cypress', category: 'Testing & Quality Assurance', iconName: 'SiCypress' },
  { name: 'Unit Testing', category: 'Testing & Quality Assurance', iconName: 'FlaskConical' },
  { name: 'Integration Testing', category: 'Testing & Quality Assurance', iconName: 'FlaskConical' },
  { name: 'End-to-End (E2E) Testing', category: 'Testing & Quality Assurance', iconName: 'FlaskConical' },
  { name: 'API Testing', category: 'Testing & Quality Assurance', iconName: 'FlaskConical' },

  // Development Tools & Methodologies
  { name: 'Azure DevOps', category: 'Tools & Methodologies', iconName: 'GitPullRequest' },
  { name: 'Jira', category: 'Tools & Methodologies', iconName: 'SiJira' },
  { name: 'Agile', category: 'Tools & Methodologies', iconName: 'Repeat', plain: true },
  { name: 'Scrum', category: 'Tools & Methodologies', iconName: 'RefreshCw', plain: true },
  { name: 'Visual Studio Code', category: 'Tools & Methodologies', iconName: 'SquareTerminal' },
  { name: 'Android Studio', category: 'Tools & Methodologies', iconName: 'SiAndroidstudio' },
  { name: 'SourceTree', category: 'Tools & Methodologies', iconName: 'SiSourcetree' },

  // Professional Skills
  { name: 'Technical Leadership', category: 'Professional Skills', iconName: 'Compass', plain: true },
  { name: 'Problem-Solving', category: 'Professional Skills', iconName: 'Puzzle', plain: true },
  { name: 'Team Collaboration', category: 'Professional Skills', iconName: 'Users', plain: true },
  { name: 'Communication', category: 'Professional Skills', iconName: 'MessageCircle', plain: true },
  { name: 'Adaptability', category: 'Professional Skills', iconName: 'RefreshCw', plain: true },
  { name: 'Continuous Learning', category: 'Professional Skills', iconName: 'GraduationCap', plain: true },
];

/** Skills shown in the Hero tech marquee: brand-logo skills only, in display order. */
export const MARQUEE_SKILLS = [
  'JavaScript',
  'TypeScript',
  'React.js',
  'Next.js',
  'Angular',
  'React Native',
  'Redux',
  'Tailwind CSS',
  'Material UI (MUI)',
  'Node.js',
  'NestJS',
  'Express.js',
  'GraphQL',
  'PostgreSQL',
  'MongoDB',
  'MySQL',
  'Redis',
  'Firebase Authentication',
  'Docker',
  'Git',
  'Jest',
  'Cypress',
  'Cursor',
  'Claude Code',
];

/** Stack shown in the Hero code window. */
export const HERO_STACK = ['TypeScript', 'React.js', 'Angular', 'Node.js', 'NestJS'];
