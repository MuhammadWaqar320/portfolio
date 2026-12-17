import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Database, GitBranch, Monitor, Wrench, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import SectionBackground from '@/components/SectionBackground';
import SectionHeading from '@/components/SectionHeading';
import { ICON_MAP, ICON_COLORS_OFFICIAL, LUCIDE_ICON_MAP } from '@/data/skillIcons';
import { skills, type Skill, type SkillCategory } from '@/data/skills';
import { cn } from '@/lib/utils';
import '@/styles/sections.css';

// Each tab shows two category cards side by side.
const TABS: { label: string; icon: LucideIcon; categories: [SkillCategory, SkillCategory] }[] = [
  { label: 'Frontend & Backend', icon: Monitor, categories: ['Frontend', 'Backend Development'] },
  { label: 'Languages & GenAI', icon: Code2, categories: ['Programming Languages', 'Generative & Agentic AI'] },
  { label: 'Databases & Cloud', icon: Database, categories: ['Databases & ORMs', 'Cloud & Deployment'] },
  { label: 'DevOps & Testing', icon: GitBranch, categories: ['DevOps & CI/CD', 'Testing & Quality Assurance'] },
  { label: 'Tools & Professional', icon: Wrench, categories: ['Tools & Methodologies', 'Professional Skills'] },
];

export default function Skills() {
  const reduceMotion = useReducedMotion();
  // cat = index of the selected category (0-9). Desktop shows its pair; below md only that one category shows.
  const [cat, setCat] = useState(0);
  const tab = Math.floor(cat / 2);
  const active = TABS[tab];

  return (
    <section id="skills" className="relative isolate py-10 md:py-14">
      <SectionBackground variant="grid" />
      <div className="mx-auto w-full max-w-[1740px] px-6 md:px-12">
        <SectionHeading
          prompt="skills"
          title="Technical Arsenal"
          align="center"
          subtitle="The languages, frameworks, platforms and practices I use to build and ship web, mobile and GenAI products."
          className="mb-10"
        />

        {/* Category tabs */}
        <div role="tablist" aria-label="Skill categories" className="mb-10 hidden flex-wrap justify-start gap-3 md:flex">
          {TABS.map(({ label, icon: Icon }, i) => {
            const isActive = tab === i;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setCat(i * 2)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isActive
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card/60 text-foreground hover:border-primary/50 hover:text-primary',
                )}
              >
                <Icon aria-hidden className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </div>

        {/* Small screens: one tab per category */}
        <div role="tablist" aria-label="Skill categories" className="mb-8 grid grid-cols-2 gap-2.5 md:hidden">
          {TABS.flatMap(({ icon: Icon, categories }, t) =>
            categories.map((category, j) => {
              const n = t * 2 + j;
              const isActive = cat === n;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCat(n)}
                  className={cn(
                    'flex items-center justify-center gap-2 rounded-2xl border px-3 py-2.5 text-center text-[13px] leading-tight font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    isActive
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card/60 text-foreground hover:border-primary/50 hover:text-primary',
                  )}
                >
                  <Icon aria-hidden className="h-4 w-4" />
                  {category}
                </button>
              );
            }),
          )}
        </div>

        <div key={cat} role="tabpanel" className="flex flex-col gap-5">
          {active.categories.map((category, i) => (
            <SkillGroup key={category} category={category} index={tab * 2 + i} order={i} reduceMotion={!!reduceMotion} className={i === cat % 2 ? undefined : 'max-md:hidden'} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillGroup({
  category,
  index,
  order,
  reduceMotion,
  className,
}: {
  category: SkillCategory;
  /** Position of this category across all tabs (for the 01, 02... number). */
  index: number;
  /** 0 or 1: position inside the tab, used to stagger the animation. */
  order: number;
  reduceMotion: boolean;
  className?: string;
}) {
  const items = skills.filter((skill) => skill.category === category);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 18, delay: order * 0.08 }}
      className={cn('bento-card p-7', className)}
    >
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-sm text-primary">{String(index + 1).padStart(2, '0')}</span>
        <h3 className="text-xl font-semibold text-foreground">{category}</h3>
        <span className="ml-auto shrink-0 font-mono text-xs text-muted-foreground">{items.length} skills</span>
      </div>
      <ul className="mt-6 flex flex-wrap gap-2.5">
        {items.map((skill, i) => (
          <motion.li
            key={skill.name}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.05 + order * 0.08 + i * 0.03 }}
          >
            <SkillChip skill={skill} />
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

const CHIP_CLASS =
  'skill-chip inline-flex cursor-default items-center gap-2.5 rounded-full border border-border bg-background/50 py-1.5 pl-1.5 pr-4 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-accent/40';

// Icon colour for plain (soft-skill / methodology) chips, one per skill.
const PLAIN_ICON_COLORS: Record<string, string> = {
  Agile: 'text-[#22D3EE]',
  Scrum: 'text-[#F472B6]',
  'Technical Leadership': 'text-[#F59E0B]',
  'Problem-Solving': 'text-[#A78BFA]',
  'Team Collaboration': 'text-[#38BDF8]',
  Communication: 'text-[#25D366]',
  Adaptability: 'text-[#F472B6]',
  'Continuous Learning': 'text-[#FB923C]',
};

function SkillChip({ skill }: { skill: Skill }) {
  const BrandIcon = ICON_MAP[skill.iconName];
  const NeutralIcon = LUCIDE_ICON_MAP[skill.iconName];

  // Soft skills and methodologies: plain chip, small coloured icon, no logo tile.
  if (skill.plain) {
    return (
      <span className={cn(CHIP_CLASS, 'py-2 pl-3.5')}>
        {NeutralIcon && <NeutralIcon aria-hidden className={cn('h-4 w-4', PLAIN_ICON_COLORS[skill.name] ?? 'text-primary')} />}
        {skill.name}
      </span>
    );
  }

  return (
    <span className={CHIP_CLASS}>
      {/* White tile in every theme: official brand colour for logos, fixed dark slate for generic icons (the tile is white in both themes, so a theme token would vanish in light mode) */}
      <span
        className="skill-tile flex h-8 w-8 items-center justify-center rounded-lg text-lg"
        style={{ color: ICON_COLORS_OFFICIAL[skill.iconName] ?? '#334155' }}
      >
        {BrandIcon && <BrandIcon aria-hidden />}
        {NeutralIcon && <NeutralIcon aria-hidden className="h-[18px] w-[18px]" />}
      </span>
      {skill.name}
    </span>
  );
}
