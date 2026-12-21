/**
 * Icons for the technology chips in Work Experience.
 * `icon` is a key in `ICON_MAP` (brand logo, coloured from `ICON_COLORS_OFFICIAL`) or in
 * `LUCIDE_ICON_MAP` (no brand logo exists: `color` is the technology's own brand colour).
 * Keys match the strings in `data/experience.ts` exactly.
 */
export interface TechIcon {
  icon: string;
  /** Only needed for lucide icons; brand logos take their colour from the icon map. */
  color?: string;
}

const AWS_ORANGE = '#FF9900';

export const TECH_ICONS: Record<string, TechIcon> = {
  // Languages, frameworks and UI
  Angular: { icon: 'SiAngular' },
  'Angular Material': { icon: 'SiAngular' },
  JavaScript: { icon: 'SiJavascript' },
  TypeScript: { icon: 'SiTypescript' },
  'React.js': { icon: 'SiReact' },
  'React Native': { icon: 'SiReact' },
  'Next.js': { icon: 'SiNextdotjs' },
  'React Bootstrap': { icon: 'SiReactbootstrap' },
  'Material UI': { icon: 'SiMui' },
  SASS: { icon: 'SiSass' },
  'styled-components': { icon: 'SiStyledcomponents' },

  // Backend, data and APIs
  'Node.js': { icon: 'SiNodedotjs' },
  'Express.js': { icon: 'SiExpress' },
  NestJS: { icon: 'SiNestjs' },
  'RESTful APIs': { icon: 'ApiIcon', color: '#0EA5E9' },
  'REST APIs': { icon: 'ApiIcon', color: '#0EA5E9' },
  Swagger: { icon: 'SiSwagger' },
  MySQL: { icon: 'SiMysql' },
  PostgreSQL: { icon: 'SiPostgresql' },
  'Microsoft SQL Server': { icon: 'Database', color: '#CC2927' },
  MongoDB: { icon: 'SiMongodb' },
  Firebase: { icon: 'SiFirebase' },

  // AI and cloud
  LangGraph: { icon: 'SiLangchain' },
  'AWS Bedrock': { icon: 'Cloud', color: AWS_ORANGE },
  'Amazon S3': { icon: 'Cloud', color: AWS_ORANGE },
  'Amazon Cognito': { icon: 'Cloud', color: AWS_ORANGE },

  // Testing, analytics and tooling
  Jest: { icon: 'SiJest' },
  Cypress: { icon: 'SiCypress' },
  'Amplitude Analytics': { icon: 'BarChart3', color: '#1E61F0' },
  Bitbucket: { icon: 'SiBitbucket' },
  Git: { icon: 'SiGit' },
  JIRA: { icon: 'SiJira' },
  Jira: { icon: 'SiJira' },
  SonarCloud: { icon: 'SiSonarqubecloud' },
  Graylog: { icon: 'SiGraylog' },
  'Azure DevOps': { icon: 'GitPullRequest', color: '#0078D4' },

  // Methodologies
  Agile: { icon: 'Repeat', color: '#06B6D4' },
  'Agile Methodologies': { icon: 'Repeat', color: '#06B6D4' },
  Scrum: { icon: 'RefreshCw', color: '#DB2777' },
};
