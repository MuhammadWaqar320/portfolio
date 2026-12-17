import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, FileText, Layers } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa6';
import { SiGithub, SiGmail, SiWhatsapp } from 'react-icons/si';
import Typewriter from '@/components/Typewriter';
import HeroBackground from '@/components/HeroBackground';
import CodeWindow from '@/components/CodeWindow';
import StatFan from '@/components/StatFan';
import TechMarquee from '@/components/TechMarquee';
import { experiences } from '@/data/experience';
import { FOCUS_AREAS, RESUME_URL, SOCIAL_LINKS, TAGLINES } from '@/data/profile';
import { HERO_STACK } from '@/data/skills';
import { stats } from '@/data/stats';
import { cn } from '@/lib/utils';
import { scrollToHash } from '@/lib/scroll';
import { MOD_KEY_LABEL, OPEN_PALETTE_EVENT } from '@/lib/platform';

const ROLES = [
  'Senior Software Engineer',
  'Full-Stack Engineer',
  'Frontend Engineer',
  'Mobile App Developer',
  'GenAI & AI Agent Developer',
];

const current = experiences[0];

/** Italic serif emphasis inside the intro paragraph. */
const Em = ({ children }: { children: React.ReactNode }) => (
  <em className="font-display text-[1.18em] italic leading-none tracking-normal text-foreground">{children}</em>
);

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    reduceMotion
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  const resumeProps = { target: '_blank', rel: 'noopener noreferrer' };

  return (
    <section id="hero" className="relative isolate overflow-hidden pt-32 sm:pt-40">
      <HeroBackground />

      <div className="relative z-10 mx-auto w-full max-w-[1740px] px-6 md:px-12">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          <div className="flex flex-col items-start gap-6">
            <motion.div
              {...fadeUp(0)}
              className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-border bg-card/70 py-2 pl-3.5 pr-5 backdrop-blur-sm"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
              </span>
              <span className="truncate text-sm text-foreground/90">
                {current.role} @ {current.company}
              </span>
            </motion.div>

            <div>
              <motion.p {...fadeUp(0.08)} className="mb-3 mt-2 font-mono text-sm tracking-[0.3em] text-primary">
                HI, I'M
              </motion.p>
              <motion.h1
                {...fadeUp(0.14)}
                className="font-display text-[clamp(3.4rem,13vw,5.5rem)] leading-[0.95] text-foreground sm:text-[clamp(4rem,9vw,6.5rem)] lg:text-[clamp(4.5rem,7.2vw,8rem)]"
              >
                Muhammad <span className="text-gradient italic">Waqar</span>
              </motion.h1>
            </div>

            <div className="space-y-2">
              <motion.p {...fadeUp(0.22)} className="font-heading text-2xl font-semibold text-foreground sm:text-[1.75rem]">
                Full-Stack Engineer
              </motion.p>
              <motion.p {...fadeUp(0.28)} className="min-h-[1.75rem] font-mono text-base text-muted-foreground sm:text-lg">
                <span className="mr-3 text-primary">&gt;</span>
                <Typewriter items={[...TAGLINES, ...ROLES]} />
              </motion.p>
            </div>

            <motion.p {...fadeUp(0.34)} className="max-w-[34rem] text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-[1.7]">
              I turn ideas into <Em>exceptional digital experiences</Em>, from <Em>highly scalable web applications</Em> and sleek mobile apps to the system architecture that powers them, always wrapped in <Em>polished, intuitive interfaces</Em> people love to use.
            </motion.p>

            <motion.div {...fadeUp(0.4)} className="mt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToHash('#projects')}
                className="inline-flex h-14 items-center gap-2.5 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground shadow-[0_12px_40px_-10px_hsl(var(--primary)/0.65)] transition-all hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                View my work <ArrowRight className="h-[18px] w-[18px]" aria-hidden />
              </button>
              <a
                href={RESUME_URL}
                {...resumeProps}
                className="inline-flex h-14 items-center gap-2.5 rounded-full border border-border bg-card/70 px-7 text-base font-semibold text-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <FileText className="h-[18px] w-[18px]" aria-hidden /> Resume
              </a>
            </motion.div>

            <motion.div {...fadeUp(0.48)} className="flex flex-wrap items-center gap-3">
              <SocialLink href={SOCIAL_LINKS.github.href} label="GitHub" color="text-[#181717] dark:text-white" icon={<SiGithub className="h-5 w-5" />} external />
              <SocialLink href={SOCIAL_LINKS.linkedin.href} label="LinkedIn" color="text-[#0A66C2] dark:text-[#4A9BEA]" icon={<FaLinkedin className="h-5 w-5" />} external />
              <SocialLink href={SOCIAL_LINKS.email.href} label="Email" color="text-[#EA4335]" icon={<SiGmail className="h-5 w-5" />} />
              <SocialLink href={SOCIAL_LINKS.whatsapp.href} label="WhatsApp" color="text-[#25D366]" icon={<SiWhatsapp className="h-5 w-5" />} external />
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent(OPEN_PALETTE_EVENT))}
                className="ml-3 hidden items-center gap-2 rounded-full text-base text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex"
              >
                or press
                <kbd className="rounded-md border border-border bg-card/70 px-2 py-0.5 font-mono text-sm text-foreground/80">{MOD_KEY_LABEL}</kbd>
                <kbd className="rounded-md border border-border bg-card/70 px-2 py-0.5 font-mono text-sm text-foreground/80">K</kbd>
              </button>
            </motion.div>
          </div>

          <motion.div
            {...(reduceMotion
              ? { initial: false as const }
              : {
                  initial: { opacity: 0, y: 30 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] as const },
                })}
            className="w-full lg:ml-auto lg:max-w-[700px]"
          >
            <CodeWindow
              name="waqar"
              tilt
              fields={[
                { key: 'role', value: current.role },
                { key: 'experience', value: `${stats[0].value} years` },
                { key: 'currentlyAt', value: current.shortName ?? current.company },
                { key: 'tagline', value: TAGLINES[0] },
              ]}
              lists={[
                { key: 'stack', values: HERO_STACK },
                { key: 'focus', values: FOCUS_AREAS.slice(0, 1) },
              ]}
            />
          </motion.div>
        </div>

        <motion.div
          {...(reduceMotion
            ? { initial: false as const }
            : {
                initial: { opacity: 0, y: 30 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, margin: '-60px' },
                transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
              })}
          className="bento-card mt-16 overflow-hidden px-6 pt-8 pb-4 md:px-10 lg:mt-24"
        >
          <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-primary">
              <Layers className="h-3.5 w-3.5" />
            </span>
            By the numbers
          </p>
          <div className="mt-4">
            <StatFan stats={stats} />
          </div>
        </motion.div>
      </div>

      <TechMarquee className="relative z-10 mt-10 pb-8 lg:mt-12 lg:pb-10" />
    </section>
  );
}

function SocialLink({ href, label, icon, color, external }: { href: string; label: string; icon: React.ReactNode; color: string; external?: boolean }) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'flex h-[52px] w-[52px] items-center justify-center rounded-full border border-border bg-card/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        color,
      )}
    >
      {icon}
    </a>
  );
}
