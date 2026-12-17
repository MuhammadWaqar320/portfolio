import { useRef } from 'react';
import { Briefcase } from 'lucide-react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import SectionBackground from '@/components/SectionBackground';
import SectionHeading from '@/components/SectionHeading';
import { experiences, type Experience as ExperienceEntry } from '@/data/experience';
import { cn } from '@/lib/utils';

export default function Experience() {
  const reduceMotion = useReducedMotion();
  const timelineRef = useRef<HTMLOListElement>(null);
  // Drives the line "drawing" down the timeline as it scrolls through the viewport.
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 65%', 'end 65%'] });

  return (
    <section id="experience" className="relative isolate py-10 md:py-14">
      <SectionBackground variant="beams" />
      <div className="mx-auto w-full max-w-[1740px] px-6 md:px-12">
        <SectionHeading prompt="experience" title="Work Experience" align="center" className="mb-14" />

        <ol ref={timelineRef} className="relative space-y-6 md:space-y-8">
          {/* Timeline line: hairline track + mint progress line */}
          <div aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-border md:left-[12rem]" />
          <motion.div
            aria-hidden
            style={reduceMotion ? undefined : { scaleY: scrollYProgress }}
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-primary/70 md:left-[12rem]"
          />
          {experiences.map((experience, index) => (
            <TimelineEntry key={experience.id} experience={experience} current={index === 0} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function TimelineEntry({ experience, current }: { experience: ExperienceEntry; current: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.li
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative grid gap-3 pl-8 md:grid-cols-[10.5rem_1fr] md:gap-x-12 md:pl-0"
    >
      {/* Timeline node: briefcase icon */}
      <span
        aria-hidden
        className={cn(
          'absolute -left-[7px] top-0 z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 md:left-[12rem] md:top-4 md:h-9 md:w-9 md:-translate-x-1/2',
          current
            ? 'border-primary bg-primary text-primary-foreground shadow-[0_0_16px_2px_hsl(var(--primary)/0.55)]'
            : 'border-border bg-card text-muted-foreground',
        )}
      >
        <Briefcase className="h-3.5 w-3.5 md:h-4 md:w-4" />
      </span>

      {/* Period */}
      <div className="flex items-center gap-3 md:flex-col md:items-end md:gap-2 md:pt-6">
        <span className="font-mono text-sm text-muted-foreground md:text-right">{experience.period}</span>
        {current && (
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-primary">
            Now
          </span>
        )}
      </div>

      {/* Card */}
      <div className="bento-card p-6 md:p-9">
        <h3 className="text-xl font-bold text-foreground md:text-2xl">{experience.role}</h3>
        <p className="mt-1.5 text-lg font-medium text-primary">{experience.company}</p>

        <ul className="mt-5 space-y-2.5">
          {experience.description.map((line) => (
            <li key={line} className="flex items-start gap-3 text-muted-foreground">
              <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-primary" />
              <span className="leading-relaxed">{line}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2">
          {experience.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-background/50 px-3 py-1 font-mono text-xs text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </motion.li>
  );
}
