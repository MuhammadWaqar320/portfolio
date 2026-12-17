import { useId } from 'react';
import { cn } from '@/lib/utils';

/**
 * Brand logo: a bold "M" with a lightning-edged "W", wrapped by a mint orbit
 * swoosh. Original artwork for this portfolio, drawn in theme tokens so it
 * follows the active theme (wrap in `.force-dark` to pin it to a dark tile).
 *
 * - `MonogramMark`: small circular badge (ring + glyph) for the navbar, orb and
 *   other compact spots.
 * - `MonogramLockup`: large horizontal logo (glyph, divider, two-line name,
 *   code tag and role line) for the About card.
 */

const MINT = 'hsl(var(--primary))';
const INK = 'hsl(var(--foreground))';

/**
 * The M / W / swoosh artwork, drawn in a 200 x 200 box (content spans roughly
 * x 40-166, y 44-146) so the badge and the lockup share one source of truth.
 */
function Glyph({ knock = 'hsl(var(--card))' }: { knock?: string }) {
  const id = useId();
  const inkId = `${id}-ink`;
  const mintId = `${id}-mint`;
  return (
    <g>
      <defs>
        <linearGradient id={inkId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: INK }} />
          <stop offset="1" style={{ stopColor: INK, stopOpacity: 0.72 }} />
        </linearGradient>
        <linearGradient id={mintId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: MINT }} />
          <stop offset="1" style={{ stopColor: MINT }} />
        </linearGradient>
      </defs>
      {/* Orbit swoosh, lower sweep (tapered crescent under the letters). */}
      <path
        d="M40 122 C48 148 106 148 144 116 C168 96 168 62 150 50 C160 74 152 94 128 110 C94 132 56 138 40 122 Z"
        fill={`url(#${mintId})`}
      />
      {/* Orbit swoosh, upper sweep over the top of the M. */}
      <path d="M68 66 C98 46 138 42 158 52 C132 52 98 60 68 66 Z" fill={`url(#${mintId})`} />
      {/* M */}
      <polygon
        points="50,128 50,66 62,66 80,92 98,66 110,66 110,128 99,128 99,84 83,108 77,108 61,84 61,128"
        fill={`url(#${inkId})`}
      />
      {/* Lightning W: a surface-coloured under-stroke separates it from the swoosh. */}
      <polyline
        points="100,90 113,134 126,100 138,134 153,76"
        fill="none"
        stroke={knock}
        strokeWidth={16}
        strokeLinejoin="miter"
        strokeMiterlimit={8}
      />
      <polyline
        points="100,90 113,134 126,100 138,134 153,76"
        fill="none"
        stroke={`url(#${mintId})`}
        strokeWidth={8}
        strokeLinejoin="miter"
        strokeMiterlimit={8}
      />
    </g>
  );
}

interface MonogramMarkProps {
  className?: string;
}

/** Small badge: glowing mint ring around the glyph. */
export function MonogramMark({ className }: MonogramMarkProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label="Muhammad Waqar monogram"
      className={cn('h-full w-full', className)}
    >
      <circle
        cx="100"
        cy="100"
        r="93"
        fill="hsl(var(--background))"
        stroke={MINT}
        strokeWidth={6}
        style={{ filter: `drop-shadow(0 0 5px ${MINT})` }}
      />
      <g transform="translate(100 100) scale(0.82) translate(-103 -98)">
        <Glyph knock="hsl(var(--background))" />
      </g>
    </svg>
  );
}

interface MonogramLockupProps {
  className?: string;
  name?: string;
  role?: string;
}

/** Large logo: glyph | divider | two-line name + code tag, with a role line below. */
export function MonogramLockup({
  className,
  name = 'Muhammad Waqar',
  role = 'Full-Stack Engineer',
}: MonogramLockupProps) {
  const [first, ...rest] = name.split(' ');
  return (
    <div className={cn('flex w-full flex-col items-center gap-5', className)}>
      <div className="flex w-full items-center justify-center gap-4 sm:gap-5">
        <svg
          viewBox="34 40 138 112"
          role="img"
          aria-label={`${name} monogram`}
          className="h-auto w-[34%] shrink-0"
        >
          <Glyph />
        </svg>
        <span aria-hidden className="h-16 w-px shrink-0 bg-border sm:h-20" />
        <div className="min-w-0">
          <p className="text-[1.7rem] font-semibold leading-[1.05] tracking-tight text-foreground sm:text-[2.1rem]">
            {first}
          </p>
          <p className="flex items-center gap-3 text-[1.7rem] font-semibold leading-[1.05] tracking-tight text-primary sm:text-[2.1rem]">
            {rest.join(' ')}
            <span aria-hidden className="font-mono text-base font-medium text-primary/90 sm:text-lg">
              {'</>'}
            </span>
          </p>
        </div>
      </div>
      <p className="flex w-full items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-muted-foreground sm:text-[11px]">
        <span className="h-px flex-1 bg-border" />
        {role}
        <span className="h-px flex-1 bg-border" />
      </p>
    </div>
  );
}
