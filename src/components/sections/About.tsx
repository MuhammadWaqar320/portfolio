import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Bot,
  Cloud,
  Compass,
  Gauge,
  GraduationCap,
  Languages,
  Layers,
  MessageCircle,
  MonitorSmartphone,
  Network,
  Puzzle,
  RefreshCw,
  Server,
  ShieldCheck,
  User,
  Users,
  type LucideIcon,
} from 'lucide-react';
import SectionBackground from '@/components/SectionBackground';
import SectionHeading from '@/components/SectionHeading';
import { experiences } from '@/data/experience';
import { AWARDS, CERTIFICATE, EDUCATION, FOCUS_AREAS, LANGUAGES } from '@/data/profile';
import { useReveal } from '@/hooks/use-reveal';
import { scrollToHash } from '@/lib/scroll';
import { cn } from '@/lib/utils';
import aboutPhoto from '@/assets/about-photo.webp';

const current = experiences[0];

// Taken from the "Professional Skills" line of the resume.
const TRAITS = [
  { icon: Compass, label: 'Technical Leadership', color: 'text-[#F59E0B]' },
  { icon: Puzzle, label: 'Problem-Solving', color: 'text-[#A78BFA]' },
  { icon: Users, label: 'Team Collaboration', color: 'text-[#38BDF8]' },
  { icon: MessageCircle, label: 'Communication', color: 'text-[#25D366]' },
  { icon: RefreshCw, label: 'Adaptability', color: 'text-[#F472B6]' },
  { icon: GraduationCap, label: 'Continuous Learning', color: 'text-[#FB923C]' },
];

// One icon + accent colour per focus area, keyed by the label in FOCUS_AREAS. Unknown labels fall back to a neutral layers icon.
const FOCUS_ICONS: Record<string, { icon: LucideIcon; color: string }> = {
  'Scalable web & mobile apps': { icon: MonitorSmartphone, color: '#38BDF8' },
  'Architecture & performance': { icon: Gauge, color: '#F59E0B' },
  'System design': { icon: Network, color: '#A78BFA' },
  'GenAI & AI agents': { icon: Bot, color: '#F472B6' },
  'REST APIs with Node.js & NestJS': { icon: Server, color: '#25D366' },
  'AWS & Firebase cloud': { icon: Cloud, color: '#FB923C' },
  'Testing & CI/CD': { icon: ShieldCheck, color: '#3B82F6' },
};
const FOCUS_FALLBACK = { icon: Layers, color: '#94A3B8' };

export default function About() {
  const reveal = useReveal();

  return (
    <section id="about" className="relative isolate py-10 md:py-14">
      <SectionBackground variant="orbits" />
      <div className="mx-auto w-full max-w-[1740px] px-6 md:px-12">
        <SectionHeading prompt="about" title="Passionate Engineer, Creative Thinker" align="center" className="mb-10" />

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Who I am */}
          <motion.div {...reveal()} className="bento-card p-7 md:p-8 lg:col-span-8">
            <CardLabel iconClass="text-[#38BDF8]" icon={<User className="h-3.5 w-3.5" />}>Who I am</CardLabel>
            <div className="mt-5 space-y-3.5 text-[0.95rem] leading-relaxed text-muted-foreground md:text-base md:leading-relaxed">
              <p>
                I'm a Full-Stack Engineer with 5+ years of experience developing scalable, high-performance web and mobile applications. I'm proficient in React.js, Angular, Next.js and React Native, and I integrate and build backend services with Node.js, Express.js and NestJS to deliver seamless end-to-end features.
              </p>
              <p>
                I also build GenAI-powered applications: integrating LLMs, building AI agents and agentic workflows, and leveraging AI coding assistants to boost my development productivity.
              </p>
              <p>
                I deliver AI-powered, real-time solutions using AWS and Firebase, with a strong focus on frontend development, working alongside designers, QA engineers, backend developers and product stakeholders in Agile teams.
              </p>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2.5 border-t border-dashed border-border pt-5">
              {TRAITS.map(({ icon: Icon, label, color }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-3.5 py-1.5 font-mono text-xs text-foreground/90 transition-colors hover:border-primary/40"
                >
                  <Icon className={cn('h-3.5 w-3.5', color)} />
                  {label}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Photo */}
          <motion.div {...reveal({ delay: 0.1 })} className="lg:col-span-4">
            <PhotoCard />
          </motion.div>

          {/* Currently + Languages (stacked in one column) */}
          <div className="flex flex-col gap-5 lg:col-span-4">
          <motion.div {...reveal({ delay: 0.05 })} className="bento-card flex flex-1 flex-col p-8">
            <CardLabel
              iconClass="text-[#22C55E]"
              icon={
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#22C55E]/60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
                </span>
              }
            >
              Currently
            </CardLabel>
            <h3 className="mt-6 text-2xl font-semibold text-foreground">{current.role}</h3>
            <p className="mt-2 text-muted-foreground">
              <span className="text-primary">{current.company}</span> · {current.period}
            </p>
            <button
              type="button"
              onClick={() => scrollToHash('#experience')}
              className="group mt-4 -mb-2 inline-flex items-center gap-2 self-start rounded-sm py-2 font-medium text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Full experience
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>

          {/* Languages */}
          <motion.div {...reveal({ delay: 0.15 })} className="bento-card p-8">
            <CardLabel iconClass="text-[#A78BFA]" icon={<Languages className="h-3.5 w-3.5" />}>Languages</CardLabel>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {LANGUAGES.map((language) => (
                <li
                  key={language}
                  className="rounded-full border border-border bg-background/50 px-4 py-2 font-mono text-sm text-foreground/90"
                >
                  {language}
                </li>
              ))}
            </ul>
          </motion.div>
          </div>

          {/* Education */}
          <motion.div {...reveal({ delay: 0.1 })} className="bento-card flex flex-col p-8 lg:col-span-4">
            <CardLabel iconClass="text-[#FB923C]" icon={<GraduationCap className="h-3.5 w-3.5" />}>Education</CardLabel>
            <h3 className="mt-6 text-2xl font-semibold leading-snug text-foreground">{EDUCATION.degree}</h3>
            <p className="mt-2 text-muted-foreground">
              <span className="text-primary">{EDUCATION.school}</span> · {EDUCATION.period}
            </p>
            <p className="mt-4 inline-flex w-fit items-center rounded-full border border-border bg-background/50 px-3 py-1 font-mono text-xs text-foreground/90">
              CGPA {EDUCATION.cgpa}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{EDUCATION.project}</p>
          </motion.div>

          {/* What I focus on */}
          <motion.div {...reveal({ delay: 0.15 })} className="bento-card p-8 lg:col-span-4">
            <CardLabel iconClass="text-[#F472B6]" icon={<Layers className="h-3.5 w-3.5" />}>What I focus on</CardLabel>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {FOCUS_AREAS.map((label) => {
                const { icon: Icon, color } = FOCUS_ICONS[label] ?? FOCUS_FALLBACK;
                return (
                  <li
                    key={label}
                    className="flex items-center gap-2 rounded-full border border-border bg-background/50 py-1.5 pl-1.5 pr-3.5 font-mono text-[13px] text-foreground/90 transition-colors hover:border-primary/40 sm:gap-2.5 sm:pr-4 sm:text-sm"
                  >
                    <span
                      aria-hidden
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                      style={{ color, backgroundColor: `${color}26` }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    {label}
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Certificate */}
          <motion.div {...reveal({ delay: 0.05 })} className="bento-card flex flex-col p-8 lg:col-span-6">
            <CardLabel iconClass="text-[#3B82F6]" icon={<BadgeCheck className="h-3.5 w-3.5" />}>Certificate</CardLabel>
            <h3 className="mt-6 text-2xl font-semibold leading-snug text-foreground">{CERTIFICATE.title}</h3>
            <p className="mt-2 text-muted-foreground">
              <span className="text-primary">{CERTIFICATE.issuer}</span> · Issued {CERTIFICATE.issued}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{CERTIFICATE.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {CERTIFICATE.topics.map((topic) => (
                <li
                  key={topic}
                  className="rounded-full border border-border bg-background/50 px-3 py-1 font-mono text-xs text-foreground/90"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Awards */}
          <motion.div {...reveal({ delay: 0.1 })} className="bento-card p-8 lg:col-span-6">
            <CardLabel iconClass="text-[#F59E0B]" icon={<Award className="h-3.5 w-3.5" />}>Awards</CardLabel>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2">
              {AWARDS.map((award) => (
                <li key={award.title}>
                  <h3 className="text-xl font-semibold leading-snug text-foreground">{award.title}</h3>
                  <p className="mt-1 text-primary">{award.org}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{award.description}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CardLabel({ icon, iconClass = 'text-primary', children, className }: { icon: ReactNode; iconClass?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn('flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground', className)}>
      <span className={iconClass}>{icon}</span>
      {children}
    </p>
  );
}

function PhotoCard() {
  return (
    <div className="bento-card relative h-full min-h-[320px] overflow-hidden">
      <img
        src={aboutPhoto}
        alt="Muhammad Waqar"
        width={720}
        height={959}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-[50%_14%]"
      />
      <div aria-hidden className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-border" />
    </div>
  );
}
