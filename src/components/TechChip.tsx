import { ICON_COLORS_OFFICIAL, ICON_MAP, LUCIDE_ICON_MAP } from '@/data/skillIcons';
import { TECH_ICONS } from '@/data/techIcons';
import { cn } from '@/lib/utils';
import '@/styles/sections.css';

/**
 * Technology pill: the logo on a small white tile in the technology's own colour (white keeps
 * near-black and pale brand colours readable in both themes), then the name.
 * Names without an entry in `TECH_ICONS` render as a plain pill. Renders an `<li>`.
 */
export default function TechChip({
  name,
  compact = false,
  denseOnMobile = false,
  className,
}: {
  name: string;
  compact?: boolean;
  denseOnMobile?: boolean;
  className?: string;
}) {
  const entry = TECH_ICONS[name];
  const BrandIcon = entry ? ICON_MAP[entry.icon] : undefined;
  const NeutralIcon = entry ? LUCIDE_ICON_MAP[entry.icon] : undefined;
  const color = entry?.color ?? (entry ? ICON_COLORS_OFFICIAL[entry.icon] : undefined) ?? '#334155';

  return (
    <li
      className={cn(
        'skill-chip inline-flex items-center border border-border bg-background/50 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground',
        compact ? 'gap-1.5 rounded-md py-1 pl-1 pr-2' : 'gap-2 rounded-full py-1 pl-1 pr-3 font-mono',
        // Phones only: a tighter pill so more fit on each row.
        denseOnMobile && !compact && 'max-md:gap-1.5 max-md:pr-2.5 max-md:text-[11px]',
        className,
      )}
    >
      {(BrandIcon || NeutralIcon) && (
        <span
          className={cn(
            'skill-tile flex shrink-0 items-center justify-center',
            compact ? 'h-4 w-4 rounded text-[11px]' : 'h-5 w-5 rounded-md text-[13px]',
            denseOnMobile && !compact && 'max-md:h-4 max-md:w-4 max-md:rounded max-md:text-[11px]',
          )}
          style={{ color }}
        >
          {BrandIcon && <BrandIcon aria-hidden />}
          {NeutralIcon && <NeutralIcon aria-hidden className={cn(compact ? 'h-2.5 w-2.5' : 'h-3 w-3', denseOnMobile && !compact && 'max-md:h-2.5 max-md:w-2.5')} />}
        </span>
      )}
      {name}
    </li>
  );
}
