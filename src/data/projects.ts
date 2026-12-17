import secpImage from '@/assets/secp.webp';
import transconomyImage from '@/assets/transconomy_road_map.webp';
import chatbotImage from '@/assets/chatbot.webp';
import resurgenceImage from '@/assets/resurgence.png';
import thriftImage from '@/assets/thrift.webp';

/** Which generated cover illustration (components/ProjectCover.tsx) a project uses. */
export type ProjectCoverKind = 'document' | 'storefront' | 'dashboard' | 'chat' | 'mobile' | 'enterprise' | 'listing';

/** Filter chip / badge a project belongs to (Projects section). */
export type ProjectFilter = 'web' | 'enterprise' | 'ai' | 'mobile' | 'others';

export interface Project {
  id: string;
  title: string;
  /** Filter chip and cover badge this project sits under. */
  filter: ProjectFilter;
  /** One-line card summary (the full description opens in the details dialog). */
  summary: string;
  subtitle: string; // shown in the accent colour under the title
  category: string; // mono uppercase label above the title
  description: string;
  cover: ProjectCoverKind;
  /** Real screenshot used as the thumbnail; the generated cover is the fallback when unset. */
  image?: string;
  /** 'contain' for small logos/icons: shown whole over a blurred copy of itself instead of cropped. Default 'cover'. */
  imageFit?: 'cover' | 'contain';
  imageColor: string; // Gradient classes behind the cover art (theme tokens only: mint, teal, sage, warm)
  contributions: string[]; // "Key contributions" accordion
  tags: string[];
  /** No public URLs exist in the resume; the Live / Code buttons only render when these are set. */
  liveUrl?: string;
  codeUrl?: string;
}

/** All projects come from the resume (work experience and the final year project). */
export const projects: Project[] = [
  {
    id: '1',
    filter: 'enterprise',
    summary: 'A government portal for SECP: online company registration, filings and compliance.',
    title: 'SECP LEAP',
    subtitle: 'Securities and Exchange Commission of Pakistan · Techlogix',
    category: 'Regulatory · Digital Services',
    description:
      'A digital transformation initiative for the Securities and Exchange Commission of Pakistan (SECP), designed to modernize and streamline corporate regulatory services. The platform enables businesses to perform online company registration, name reservation, statutory filings, compliance management, licensing, and other regulatory processes through a secure, scalable, and user-friendly digital portal, improving efficiency and accessibility for stakeholders across Pakistan.',
    cover: 'enterprise',
    image: secpImage,
    imageColor: 'from-warm/30 via-primary/15 to-card',
    contributions: [
      'Developing and maintaining enterprise-scale features for the SECP LEAP project using Angular and TypeScript',
      'Designing and implementing scalable, responsive, and user-friendly interfaces following modern frontend architecture and development best practices',
      'Integrating RESTful APIs and collaborating with backend engineers to deliver secure, reliable, and efficient end-to-end solutions',
      'Optimizing application performance, reducing load times, and improving overall responsiveness by up to 20%',
      'Collaborating with cross-functional teams in an Agile/Scrum environment to deliver high-quality, maintainable, and scalable software solutions',
    ],
    tags: ['Angular', 'TypeScript', 'Angular Material', 'PostgreSQL', 'JavaScript', 'Git', 'Jira', 'Bitbucket', 'Agile Methodologies', 'REST APIs'],
    liveUrl: 'https://leap.secp.gov.pk/#/landing-page',
  },
  {
    id: '2',
    filter: 'web',
    summary: 'AI-powered roadway asset inventories that meet U.S. national and state standards.',
    title: 'Transconomy Roadmap',
    subtitle: 'Asset management platform · iENGINEERING',
    category: 'Asset Management · Geospatial',
    description:
      'Transconomy is an AI-powered platform that creates accurate roadway asset inventories, ensuring they meet U.S. national and state standards. I developed the Transconomy dashboards using ReactJS and NestJS, simplifying the classification and management of traffic signs and other roadway assets for agencies.',
    cover: 'dashboard',
    image: transconomyImage,
    imageColor: 'from-primary/40 via-secondary/20 to-card',
    contributions: [
      'Led frontend development using React.js, Next.js, Angular and React Bootstrap',
      'Built interactive dashboards for asset visualization, performance analysis and geospatial data representation',
      'Contributed to backend development using NestJS',
      'Awarded Employee of the Quarter for contributions to the Transconomy project',
    ],
    tags: ['React.js', 'Node.js', 'NestJS', 'JavaScript', 'Microsoft SQL Server'],
    liveUrl: 'https://transconomy.com/',
  },
  {
    id: '3',
    filter: 'ai',
    summary: 'A full-stack chatbot with real-time conversations, LangGraph and AWS Bedrock.',
    title: 'AI-Powered Chatbot',
    subtitle: 'Full-stack GenAI chatbot · iENGINEERING',
    category: 'GenAI · Agentic AI',
    description:
      'A full-stack AI-powered chatbot enabling real-time conversations, LLM integration and tool-based AI interactions.',
    cover: 'chat',
    image: chatbotImage,
    imageColor: 'from-secondary/40 via-accent to-card',
    contributions: [
      'Designed and developed the full stack using React.js and NestJS',
      'Integrated LLMs using LangGraph and AWS Bedrock',
      'Enabled real-time conversations',
      'Enabled tool-based AI interactions',
    ],
    tags: ['React.js', 'NestJS', 'LangGraph', 'AWS Bedrock'],
    liveUrl: 'https://transconomy.com/',
  },
  {
    id: '4',
    filter: 'others',
    summary: 'Instantly see if a second-hand item is worth selling online, and where.',
    title: 'Thrift',
    subtitle: 'Price recommendation platform · Fusion Startup Engineering Studio',
    category: 'Pricing · Recommendation',
    description:
      'Thrift allows users to quickly and simply understand if an item is worth selling online and where. The Thrift vision is to automate the collection of data across various marketplaces to give a user a quick indication of price on the marketplace. Our Thrift Assist service aims to help users make an informed decision, based on the most accurate data we can find around recent listing prices, recent sold prices, identical or similar items sold in the past 30 days and current marketplace, postage and payment fees.',
    cover: 'listing',
    image: thriftImage,
    imageColor: 'from-primary/30 via-warm/15 to-card',
    contributions: [
      'Developed features for the platform',
      'Collaborated with UK-based product and engineering teams in an Agile environment',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Material UI', 'SASS', 'Jest', 'SonarCloud', 'Graylog', 'Swagger', 'Jira', 'Bitbucket'],
    codeUrl: 'https://github.com/MuhammadWaqar320/thrift',
  },
  {
    id: '5',
    filter: 'mobile',
    summary: 'A mobile app with an extensive library of books, plus a React.js admin dashboard.',
    title: 'Resurgence Novel',
    subtitle: 'Novel-reading application · Fusion Startup Engineering Studio',
    category: 'Mobile · Reading',
    description:
      'Resurgence Novel is a sophisticated mobile application designed to provide users with a seamless platform for reading an extensive collection of books. The app offers a vast library with a diverse selection of literary works to cater to various interests and preferences. Users can conveniently manage their book collection and personal account settings. Moreover, the application is equipped with a robust admin dashboard, developed using the powerful React.js framework.',
    cover: 'mobile',
    image: resurgenceImage,
    imageFit: 'contain',
    imageColor: 'from-secondary/30 via-primary/15 to-card',
    contributions: [
      'Developed features for the application, including its mobile interface and React.js admin dashboard',
      'Collaborated with UK-based product and engineering teams in an Agile environment',
    ],
    tags: ['React.js', 'React Native', 'TypeScript', 'Jest', 'Firebase', 'SonarCloud', 'Bitbucket'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.resurgencenovels&hl=en_US',
  },
];
