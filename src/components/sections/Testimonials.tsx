import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote } from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { FaLinkedin } from 'react-icons/fa6';
import SectionBackground from '@/components/SectionBackground';
import SectionHeading from '@/components/SectionHeading';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { SOCIAL_LINKS } from '@/data/profile';
import { testimonials, type Testimonial } from '@/data/testimonials';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';

const navButton =
  'flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/70 text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40';

export default function Testimonials() {
  const reveal = useReveal();
  const [api, setApi] = useState<CarouselApi>();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [selected, setSelected] = useState<Testimonial | null>(null);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };
    update();
    api.on('select', update).on('reInit', update);
    return () => {
      api.off('select', update).off('reInit', update);
    };
  }, [api]);

  return (
    <section id="testimonials" className="relative isolate overflow-hidden py-10 md:py-14">
      <SectionBackground variant="dots" />

      <div className="mx-auto w-full max-w-[1740px] px-6 md:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            prompt="testimonials"
            title="What Colleagues Say"
            subtitle="Recommendations from mentors, managers and teammates I've worked with, taken from LinkedIn."
          />
          <motion.a
            {...reveal({ delay: 0.2 })}
            href={SOCIAL_LINKS.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border bg-card/60 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:self-auto"
          >
            <FaLinkedin aria-hidden className="h-4 w-4 text-[#0A66C2] dark:text-[#4A9BEA]" />
            See them on LinkedIn
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>
        </div>

        {/* Three cards at a time (two on tablet, one on phones), moved with the arrow buttons. */}
        <Carousel setApi={setApi} opts={{ align: 'start', slidesToScroll: 1 }} aria-label="Recommendations">
          <CarouselContent className="-ml-5 py-2">
            {testimonials.map((t) => (
              <CarouselItem key={t.id} className="basis-full pl-5 sm:basis-1/2 lg:basis-1/3">
                <TestimonialCard t={t} onOpen={() => setSelected(t)} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button type="button" aria-label="Previous recommendations" disabled={!canPrev} onClick={() => api?.scrollPrev()} className={navButton}>
            <ArrowLeft aria-hidden className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Next recommendations" disabled={!canNext} onClick={() => api?.scrollNext()} className={navButton}>
            <ArrowRight aria-hidden className="h-5 w-5" />
          </button>
        </div>
      </div>

      <RecommendationDialog t={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function Avatar({ t, size }: { t: Testimonial; size: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-semibold text-white shadow-md',
        t.avatarColor,
        size,
      )}
    >
      {t.initials}
    </span>
  );
}

function TestimonialCard({ t, onOpen }: { t: Testimonial; onOpen: () => void }) {
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const [clamped, setClamped] = useState(false);

  // Show "Show more" only when the quote is actually cut off at the current card width.
  const measure = useCallback(() => {
    const el = quoteRef.current;
    if (el) setClamped(el.scrollHeight > el.clientHeight + 1);
  }, []);
  useLayoutEffect(() => {
    measure();
    const el = quoteRef.current;
    if (!el) return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure]);

  return (
    <article className="bento-card flex h-full flex-col p-6">
      <div className="flex items-center justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
          <Quote aria-hidden className="h-4 w-4" />
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/50 px-3 py-1 font-mono text-[11px] text-muted-foreground">
          <FaLinkedin aria-hidden className="h-3.5 w-3.5 text-[#0A66C2] dark:text-[#4A9BEA]" />
          Recommendation
        </span>
      </div>

      <blockquote ref={quoteRef} className="mt-4 line-clamp-5 text-[0.9rem] leading-relaxed text-foreground/85">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      {clamped && (
        <button
          type="button"
          onClick={onOpen}
          className="-mb-2 mt-0 inline-flex w-fit items-center gap-1 rounded-sm py-2 text-sm font-semibold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Show more
          <ArrowRight aria-hidden className="h-3.5 w-3.5" />
        </button>
      )}

      <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
        <Avatar t={t} size="h-10 w-10 text-xs" />
        <span className="min-w-0">
          <span className="block font-semibold text-foreground">{t.name}</span>
          <span className="line-clamp-1 block text-xs text-muted-foreground">{t.title}</span>
          <span className="mt-0.5 block font-mono text-[11px] text-primary/80">{t.relation}</span>
        </span>
      </div>
    </article>
  );
}

/** Full recommendation in a modal. */
function RecommendationDialog({ t, onClose }: { t: Testimonial | null; onClose: () => void }) {
  return (
    <Dialog open={!!t} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90dvh] max-w-2xl overflow-y-auto p-6 sm:p-8">
        {t && (
          <>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-background/50 px-3 py-1 font-mono text-[11px] text-muted-foreground">
              <FaLinkedin aria-hidden className="h-3.5 w-3.5 text-[#0A66C2] dark:text-[#4A9BEA]" />
              LinkedIn recommendation
            </span>
            <DialogTitle className="sr-only">Recommendation from {t.name}</DialogTitle>
            <DialogDescription className="sr-only">{t.title}</DialogDescription>
            <blockquote className="mt-4 text-base leading-relaxed text-foreground/90">&ldquo;{t.quote}&rdquo;</blockquote>
            <div className="mt-6 flex items-center gap-4 border-t border-border pt-5">
              <Avatar t={t} size="h-12 w-12 text-sm" />
              <div className="min-w-0">
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.title}</p>
                <p className="mt-1 font-mono text-xs text-primary/80">
                  {t.relation} · {t.date}
                </p>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
