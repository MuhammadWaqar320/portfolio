import type { ReactNode } from 'react';
import type { ProjectCoverKind } from '@/data/projects';
import { cn } from '@/lib/utils';

/**
 * Generated cover art for project cards (no real screenshots exist yet).
 * Abstract UI wireframes drawn in SVG using theme tokens only, so they work in dark and light themes.
 * Replace with real screenshots by swapping this component for an <img> in ProjectCard.
 */
export default function ProjectCover({
  kind,
  gradient,
  image,
  imageFit = 'cover',
  alt = '',
  className,
}: {
  kind: ProjectCoverKind;
  gradient: string;
  /** Real screenshot; replaces the generated art when set. */
  image?: string;
  imageFit?: 'cover' | 'contain';
  alt?: string;
  className?: string;
}) {
  if (image && imageFit === 'contain') {
    return (
      <div className={cn('absolute inset-0 overflow-hidden', className)}>
        <img aria-hidden src={image} alt="" className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl" />
        <img
          src={image}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="absolute left-1/2 top-1/2 h-[72%] w-auto -translate-x-1/2 -translate-y-1/2 rounded-2xl shadow-2xl transition-transform duration-700 group-hover:scale-[1.06]"
        />
      </div>
    );
  }

  if (image) {
    return (
      <img
        src={image}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={cn(
          'absolute inset-0 h-full w-full bg-white object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]',
          className,
        )}
      />
    );
  }

  return (
    <div aria-hidden className={cn('absolute inset-0 overflow-hidden', className)}>
      <div className={cn('absolute inset-0 bg-gradient-to-br', gradient)} />
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(hsl(var(--foreground) / 0.06) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground) / 0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
        }}
      />
      <svg
        viewBox="0 0 400 250"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.04]"
        fill="none"
        strokeWidth="1.5"
      >
        {kind === 'document' && <DocumentArt />}
        {kind === 'storefront' && <StorefrontArt />}
        {kind === 'dashboard' && <DashboardArt />}
        {kind === 'chat' && <ChatArt />}
        {kind === 'mobile' && <MobileArt />}
        {kind === 'enterprise' && <EnterpriseArt />}
        {kind === 'listing' && <ListingArt />}
      </svg>
    </div>
  );
}

const FRAME = 'fill-card stroke-foreground/25';

function Lines({ x, y, widths, gap = 14, className = 'fill-foreground/20' }: { x: number; y: number; widths: number[]; gap?: number; className?: string }): ReactNode {
  return widths.map((w, i) => <rect key={i} x={x} y={y + i * gap} width={w} height="5" rx="2.5" className={className} />);
}

function DocumentArt() {
  return (
    <>
      <rect x="112" y="34" width="150" height="190" rx="12" transform="rotate(-7 187 129)" className="fill-card/60 stroke-foreground/15" />
      <rect x="138" y="26" width="150" height="198" rx="12" className={FRAME} />
      <rect x="154" y="44" width="70" height="8" rx="4" className="fill-primary/70" />
      <Lines x={154} y={68} widths={[118, 104, 112, 86]} />
      <rect x="154" y="130" width="118" height="30" rx="8" className="fill-primary/20 stroke-primary/50" />
      <Lines x={164} y={140} widths={[84, 58]} className="fill-primary/50" gap={10} />
      <Lines x={154} y={174} widths={[110, 72]} />
      <path d="M154 206h44" className="stroke-foreground/30" strokeLinecap="round" />
      {/* AI assistant bubble */}
      <rect x="262" y="62" width="82" height="44" rx="14" className="fill-card stroke-primary/60" />
      <circle cx="279" cy="84" r="9" className="fill-primary/80" />
      <path d="M275 84l3 3 6-6" className="stroke-primary-foreground" strokeLinecap="round" strokeLinejoin="round" />
      <Lines x={294} y={78} widths={[38, 26]} gap={10} className="fill-foreground/30" />
      {/* Export stamp */}
      <rect x="62" y="150" width="62" height="26" rx="13" className="fill-secondary/30 stroke-secondary/60" />
      <Lines x={74} y={160} widths={[38]} className="fill-secondary/80" />
    </>
  );
}

function StorefrontArt() {
  return (
    <>
      <rect x="60" y="30" width="280" height="190" rx="14" className={FRAME} />
      <path d="M60 58h280" className="stroke-foreground/20" />
      <circle cx="78" cy="44" r="4" className="fill-foreground/25" />
      <circle cx="92" cy="44" r="4" className="fill-foreground/25" />
      <circle cx="106" cy="44" r="4" className="fill-foreground/25" />
      <rect x="200" y="38" width="90" height="12" rx="6" className="fill-foreground/10" />
      <circle cx="318" cy="44" r="8" className="fill-primary/70" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${78 + i * 86} 74)`}>
          <rect width="74" height="78" rx="10" className={i === 1 ? 'fill-secondary/25 stroke-secondary/50' : 'fill-primary/15 stroke-primary/40'} />
          <path d="M18 54l14-16 12 12 8-8 10 12" className={i === 1 ? 'stroke-secondary' : 'stroke-primary'} strokeLinecap="round" strokeLinejoin="round" />
          <Lines x={0} y={90} widths={[58, 36]} gap={11} />
          <rect x="0" y="116" width="34" height="14" rx="7" className={i === 1 ? 'fill-secondary/70' : 'fill-primary/70'} />
        </g>
      ))}
      <rect x="248" y="178" width="76" height="26" rx="13" className="fill-primary" />
      <Lines x={262} y={188} widths={[48]} className="fill-primary-foreground/70" />
    </>
  );
}

function DashboardArt() {
  const bars = [46, 70, 54, 88, 64, 100, 78];
  return (
    <>
      <rect x="44" y="28" width="312" height="196" rx="14" className={FRAME} />
      {/* KPI tiles */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${60 + i * 98} 44)`}>
          <rect width="88" height="38" rx="9" className="fill-foreground/5 stroke-foreground/15" />
          <Lines x={10} y={9} widths={[30]} className="fill-foreground/25" />
          <rect x="10" y="21" width={[44, 36, 52][i]} height="8" rx="4" className={['fill-primary/80', 'fill-secondary/80', 'fill-warm/80'][i]} />
        </g>
      ))}
      {/* Bar chart */}
      <rect x="60" y="96" width="176" height="112" rx="10" className="fill-foreground/5 stroke-foreground/15" />
      {bars.map((h, i) => (
        <rect key={i} x={74 + i * 22} y={196 - h} width="12" height={h} rx="4" className={i % 2 ? 'fill-primary/45' : 'fill-primary/80'} />
      ))}
      <path d="M74 150l22-14 22 8 22-22 22 12 22-26 22 10" className="stroke-warm" strokeLinecap="round" strokeLinejoin="round" />
      {/* Donut */}
      <rect x="248" y="96" width="92" height="112" rx="10" className="fill-foreground/5 stroke-foreground/15" />
      <circle cx="294" cy="140" r="22" className="stroke-foreground/15" strokeWidth="9" />
      <circle cx="294" cy="140" r="22" className="stroke-primary" strokeWidth="9" strokeDasharray="88 138" strokeLinecap="round" transform="rotate(-90 294 140)" />
      <circle cx="294" cy="140" r="22" className="stroke-secondary" strokeWidth="9" strokeDasharray="26 138" strokeDashoffset="-96" strokeLinecap="round" transform="rotate(-90 294 140)" />
      <Lines x={262} y={178} widths={[64, 44]} gap={11} />
    </>
  );
}

function ChatArt() {
  return (
    <>
      <rect x="70" y="26" width="260" height="198" rx="14" className={FRAME} />
      <path d="M70 54h260" className="stroke-foreground/20" />
      <circle cx="88" cy="40" r="4" className="fill-foreground/25" />
      <circle cx="102" cy="40" r="4" className="fill-foreground/25" />
      <circle cx="116" cy="40" r="4" className="fill-foreground/25" />
      {/* Assistant message */}
      <circle cx="94" cy="80" r="9" className="fill-primary/80" />
      <path d="M90 80l3 3 6-6" className="stroke-primary-foreground" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="110" y="68" width="124" height="38" rx="12" className="fill-foreground/5 stroke-foreground/15" />
      <Lines x={122} y={80} widths={[96, 64]} gap={12} />
      {/* User message */}
      <rect x="170" y="116" width="140" height="28" rx="12" className="fill-primary/25 stroke-primary/50" />
      <Lines x={182} y={127} widths={[102]} className="fill-primary/60" />
      {/* Tool call chip */}
      <rect x="110" y="154" width="112" height="24" rx="12" className="fill-secondary/25 stroke-secondary/60" />
      <circle cx="124" cy="166" r="4" className="fill-secondary/80" />
      <Lines x={134} y={164} widths={[74]} className="fill-secondary/70" />
      {/* Input bar */}
      <rect x="86" y="192" width="228" height="22" rx="11" className="fill-foreground/5 stroke-foreground/20" />
      <Lines x={98} y={201} widths={[90]} className="fill-foreground/25" />
      <circle cx="298" cy="203" r="8" className="fill-primary" />
    </>
  );
}

function MobileArt() {
  return (
    <>
      <rect x="140" y="14" width="120" height="222" rx="20" className={FRAME} />
      <rect x="184" y="22" width="32" height="6" rx="3" className="fill-foreground/20" />
      {/* Book cover + text */}
      <rect x="156" y="40" width="48" height="66" rx="6" className="fill-primary/25 stroke-primary/50" />
      <path d="M166 58h28M166 68h20" className="stroke-primary" strokeLinecap="round" />
      <Lines x={212} y={46} widths={[34, 28]} className="fill-foreground/30" gap={12} />
      <rect x="212" y="76" width="34" height="14" rx="7" className="fill-primary/70" />
      <Lines x={156} y={120} widths={[88, 80, 86, 62]} gap={12} />
      <rect x="156" y="176" width="88" height="40" rx="10" className="fill-secondary/20 stroke-secondary/50" />
      <Lines x={166} y={188} widths={[60, 40]} className="fill-secondary/60" gap={11} />
      {/* Author dashboard card */}
      <rect x="40" y="76" width="86" height="82" rx="12" className="fill-card/80 stroke-foreground/20" />
      {[16, 30, 22, 40].map((h, i) => (
        <rect key={i} x={54 + i * 16} y={140 - h} width="9" height={h} rx="3" className={i % 2 ? 'fill-primary/45' : 'fill-primary/80'} />
      ))}
      <Lines x={52} y={90} widths={[40]} className="fill-foreground/30" />
      <rect x="274" y="96" width="86" height="40" rx="12" className="fill-card/80 stroke-warm/50" />
      <path d="M288 116l8 8 10-12" className="stroke-warm" strokeLinecap="round" strokeLinejoin="round" />
      <Lines x={314} y={110} widths={[34, 24]} className="fill-foreground/30" gap={11} />
    </>
  );
}

function EnterpriseArt() {
  return (
    <>
      <rect x="40" y="28" width="320" height="196" rx="14" className={FRAME} />
      <path d="M40 56h320" className="stroke-foreground/20" />
      <rect x="54" y="38" width="70" height="8" rx="4" className="fill-primary/70" />
      <circle cx="338" cy="42" r="7" className="fill-secondary/70" />
      {/* Side navigation */}
      <rect x="54" y="68" width="62" height="144" rx="10" className="fill-foreground/5 stroke-foreground/15" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="62" y={78 + i * 26} width={i === 1 ? 46 : 38} height="12" rx="6" className={i === 1 ? 'fill-primary/60' : 'fill-foreground/20'} />
      ))}
      {/* Data table */}
      <rect x="128" y="68" width="218" height="94" rx="10" className="fill-foreground/5 stroke-foreground/15" />
      <rect x="128" y="68" width="218" height="20" rx="10" className="fill-primary/20" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Lines x={140} y={100 + i * 20} widths={[44]} className="fill-foreground/30" />
          <Lines x={206} y={100 + i * 20} widths={[60]} />
          <rect x="296" y={97 + i * 20} width="34" height="11" rx="5.5" className={['fill-primary/60', 'fill-secondary/60', 'fill-warm/70'][i]} />
        </g>
      ))}
      {/* Form strip */}
      <rect x="128" y="172" width="104" height="40" rx="10" className="fill-foreground/5 stroke-foreground/15" />
      <Lines x={138} y={182} widths={[60, 40]} gap={12} />
      <rect x="244" y="180" width="102" height="26" rx="13" className="fill-primary" />
      <Lines x={266} y={190} widths={[58]} className="fill-primary-foreground/70" />
    </>
  );
}

function ListingArt() {
  return (
    <>
      <rect x="96" y="26" width="208" height="198" rx="14" className={FRAME} />
      <rect x="112" y="42" width="176" height="84" rx="10" className="fill-primary/15 stroke-primary/40" />
      <path d="M140 108l28-34 22 22 16-16 34 28" className="stroke-primary" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="148" cy="62" r="7" className="fill-warm/80" />
      <Lines x={112} y={140} widths={[120, 80]} gap={12} />
      {/* Price tag */}
      <rect x="112" y="176" width="64" height="30" rx="15" className="fill-primary" />
      <Lines x={126} y={188} widths={[36]} className="fill-primary-foreground/70" />
      {/* Recommendation chip */}
      <rect x="226" y="62" width="112" height="46" rx="14" className="fill-card stroke-secondary/60" />
      <path d="M242 92l10-12 8 8 10-14" className="stroke-secondary" strokeLinecap="round" strokeLinejoin="round" />
      <Lines x={284} y={74} widths={[40, 28]} gap={11} className="fill-foreground/30" />
      <rect x="60" y="150" width="62" height="26" rx="13" className="fill-warm/25 stroke-warm/60" />
      <Lines x={72} y={160} widths={[38]} className="fill-warm/80" />
    </>
  );
}
