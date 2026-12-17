import { MARQUEE_SKILLS, skills } from '@/data/skills';
import { ICON_MAP, ICON_COLORS_OFFICIAL } from '@/data/skillIcons';
import { cn } from '@/lib/utils';

// Brand-logo skills only (see MARQUEE_SKILLS), split into two rows.
const marqueeSkills = MARQUEE_SKILLS.flatMap((name) => skills.filter((s) => s.name === name && ICON_MAP[s.iconName]));
const half = Math.ceil(marqueeSkills.length / 2);
const ROWS = [marqueeSkills.slice(0, half), marqueeSkills.slice(half)];

function Chip({ name, iconName }: { name: string; iconName: string }) {
  const Icon = ICON_MAP[iconName];
  const color = ICON_COLORS_OFFICIAL[iconName] ?? 'hsl(var(--primary))';
  return (
    <li className="flex items-center gap-3 rounded-full border border-border bg-card/80 py-2 pl-2 pr-6 text-base font-medium text-foreground/90 shadow-[0_1px_2px_hsl(var(--shadow)/0.08)] backdrop-blur-sm">
      {/* Light tile + official brand colour, in both themes. */}
      <span
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-[hsl(var(--icon-tile))] shadow-[inset_0_0_0_1px_hsl(var(--shadow)/0.08)]"
        style={{ color }}
      >
        {Icon && <Icon className="h-5 w-5" aria-hidden />}
      </span>
      {name}
    </li>
  );
}

/**
 * Two rows of technology chips built from data/skills.ts. Row 1 scrolls left,
 * row 2 right, looping seamlessly (the track is duplicated), pausing on hover.
 * With reduced motion the rows are static and scroll horizontally by hand.
 */
export default function TechMarquee({ className }: { className?: string }) {
  return (
    <div className={cn('space-y-5', className)} role="region" aria-label="Technologies I work with">
      {ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="marquee marquee-mask">
          <div className={cn('flex w-max', rowIndex % 2 === 0 ? 'marquee-track' : 'marquee-track-reverse')}>
            <ul className="flex shrink-0 gap-4 pr-4">
              {row.map((s) => (
                <Chip key={s.name} name={s.name} iconName={s.iconName} />
              ))}
            </ul>
            <ul className="marquee-dup shrink-0 gap-4 pr-4" aria-hidden>
              {row.map((s) => (
                <Chip key={s.name} name={s.name} iconName={s.iconName} />
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
