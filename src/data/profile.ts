/**
 * Profile content taken from Muhammad Waqar's resume (the single source of truth).
 * Do not add facts that are not in the resume.
 */
/** The resume PDF lives in public/ so its URL stays stable (replace the file there to update every Resume link). */
export const RESUME_URL = '/M_Waqar_Full_Stack.pdf';

export const SOCIAL_LINKS = {
  github: { label: 'GitHub', handle: 'github.com/MuhammadWaqar320', href: 'https://github.com/MuhammadWaqar320' },
  linkedin: {
    label: 'LinkedIn',
    handle: 'linkedin.com/in/muhammad-waqar-195546207',
    href: 'https://www.linkedin.com/in/muhammad-waqar-195546207',
  },
  email: { label: 'Email', handle: 'm.waqar.c320@gmail.com', href: 'mailto:m.waqar.c320@gmail.com' },
  whatsapp: { label: 'WhatsApp', handle: '+923497673320', href: 'https://wa.me/923497673320' },
};

/** Location plus its IANA time zone (drives the live local-time clock). */
export const LOCATION = {
  label: 'Islamabad, Pakistan',
  timeZone: 'Asia/Karachi',
  shortZone: 'PKT',
};

export const EDUCATION = {
  degree: 'Bachelor of Science in Computer Science (BSCS)',
  school: 'University of Engineering & Technology, Taxila (UET)',
  period: 'Feb 2018 - Mar 2022',
  cgpa: '3.924',
  project: 'Final Year Project: AI-Based E-commerce Web App built with React.js, Django, and PostgreSQL.',
};

export const CERTIFICATE = {
  title: 'Advanced React Developer Certificate',
  issuer: 'Meta',
  issued: 'Sep 2023',
  description: "Completed Meta's official certification focused on building modern, scalable React applications.",
  topics: ['Hooks', 'Context API', 'Redux', 'Performance Optimization', 'Testing'],
};

export const LANGUAGES = ['English', 'Urdu'];

export const AWARDS = [
  {
    title: 'Employee of the Quarter',
    org: 'iENGINEERING Pvt Ltd.',
    description: 'Awarded for outstanding performance and impactful contributions to the Transconomy project.',
  },
  {
    title: 'Silver Medalist',
    org: 'UET Taxila',
    description: 'Awarded for securing 2nd position in the BSCS program (2018-2022) among all graduates.',
  },
];

/** Focus chips derived from the resume summary and experience. */
export const FOCUS_AREAS = [
  'Scalable web & mobile apps',
  'Architecture & performance',
  'System design',
  'GenAI & AI agents',
  'REST APIs with Node.js & NestJS',
  'AWS & Firebase cloud',
  'Testing & CI/CD',
];

/** Lines typed in the Hero and used in the Hero code window. */
export const TAGLINES = [
  'Building scalable web, mobile & GenAI-powered products',
  'Frontend-focused full-stack engineering',
  'AI-powered, real-time solutions on AWS & Firebase',
];
