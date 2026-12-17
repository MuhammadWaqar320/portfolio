import { useState, useEffect, useCallback, useMemo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Copy, FileText, Github, Linkedin, Menu, Mic, Palette, Search, X } from 'lucide-react';
import { useTheme } from 'next-themes';
import CommandPalette, { type PaletteAction } from '@/components/CommandPalette';
import ThemeToggle from '@/components/ThemeToggle';
import { useToast } from '@/hooks/use-toast';
import { useVoiceNav } from '@/hooks/use-voice-nav';
import { RESUME_URL, SOCIAL_LINKS } from '@/data/profile';
import { scrollToHash } from '@/lib/scroll';
import { MOD_KEY_LABEL, OPEN_PALETTE_EVENT } from '@/lib/platform';
import { cn } from '@/lib/utils';
import { MonogramMark } from '@/components/Monogram';

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Recommendations', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];

const ringButton =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';
const roundButton = cn(
  'relative flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-border bg-card/60 text-foreground transition-colors hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border disabled:hover:text-foreground',
  ringButton,
);

export default function Navigation() {
  const reduceMotion = useReducedMotion();
  const { toast } = useToast();
  const { resolvedTheme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      observer.disconnect();
    };
  }, []);

  // Ctrl/Cmd+K toggles the command palette; Esc closes the mobile menu (the palette handles its own Esc).
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMenuOpen(false);
        setPaletteOpen((open) => !open);
      } else if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // The Hero hint (and anything else) can open the palette without sharing state.
  useEffect(() => {
    const open = () => {
      setMenuOpen(false);
      setPaletteOpen(true);
    };
    window.addEventListener(OPEN_PALETTE_EVENT, open);
    return () => window.removeEventListener(OPEN_PALETTE_EVENT, open);
  }, []);

  const goTo = useCallback((href: string) => {
    setMenuOpen(false);
    scrollToHash(href);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    goTo(href);
  };

  const { supported: voiceSupported, listening, toggle: toggleVoice } = useVoiceNav({
    onMatch: (href) => {
      const name = NAV_LINKS.find((l) => l.href === href)?.name ?? 'Top';
      toast({ title: `Going to ${name}` });
      goTo(href);
    },
    onMiss: (heard, error) => {
      if (error) {
        toast({ title: 'Voice navigation unavailable', description: `The microphone could not be used (${error}).` });
      } else {
        toast({
          title: heard ? `Heard "${heard}"` : 'Did not catch that',
          description: 'Try saying "about", "experience", "projects", "skills", "contact" or "top".',
        });
      }
    },
  });

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email.handle);
      toast({ title: 'Email copied', description: SOCIAL_LINKS.email.handle });
    } catch {
      toast({ title: 'Could not copy', description: SOCIAL_LINKS.email.handle });
    }
  }, [toast]);

  const openExternal = useCallback((href: string) => {
    window.open(href, '_blank', 'noopener,noreferrer');
  }, []);

  const actions = useMemo<PaletteAction[]>(
    () => [
      {
        id: 'theme',
        label: 'Toggle theme',
        icon: <Palette />,
        hint: 'theme',
        run: () => setTheme(resolvedTheme === 'light' ? 'dark' : 'light'),
      },
      {
        id: 'resume',
        label: 'Open resume',
        icon: <FileText />,
        hint: 'resume.pdf',
        run: () => openExternal(RESUME_URL),
      },
      { id: 'email', label: 'Copy email', icon: <Copy />, hint: 'email', run: () => void copyEmail() },
      {
        id: 'github',
        label: 'Open GitHub',
        icon: <Github />,
        hint: 'github',
        run: () => openExternal(SOCIAL_LINKS.github.href),
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn',
        icon: <Linkedin />,
        hint: 'linkedin',
        run: () => openExternal(SOCIAL_LINKS.linkedin.href),
      },
    ],
    [resolvedTheme, setTheme, toast, copyEmail, openExternal],
  );

  const voiceLabel = !voiceSupported
    ? 'Voice navigation is not supported in this browser'
    : listening
      ? 'Listening... say a section name (click to stop)'
      : 'Voice navigation: click and say a section name';

  const resumeProps = { target: '_blank', rel: 'noopener noreferrer' };

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-5">
      <div className="mx-auto w-full max-w-[1740px] px-3 sm:px-4 md:px-12">
        <div
          className={cn(
            'flex items-center justify-between gap-3 rounded-full border px-2.5 py-2 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 sm:px-3',
            isScrolled || menuOpen
              ? 'border-border bg-background/80 shadow-[0_10px_40px_-15px_hsl(var(--shadow)/0.45)]'
              : 'border-border/70 bg-background/50',
          )}
        >
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            aria-label="Muhammad Waqar, back to top"
            className={cn('flex shrink-0 items-center gap-2 rounded-full pr-1 sm:gap-3 sm:pr-2', ringButton)}
          >
            {/* Logo tile stays dark in both themes (`force-dark` re-scopes the tokens). */}
            <span className="force-dark flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-card p-1">
              <MonogramMark />
            </span>
            <span className="font-display text-[1.3rem] leading-none sm:text-[1.65rem] text-foreground">
              Muhammad <span className="italic text-primary">Waqar</span>
            </span>
          </a>

          <nav className="hidden flex-1 items-center justify-center gap-1 xl:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={active ? 'true' : undefined}
                  className={cn(
                    'relative rounded-full px-2.5 py-1.5 text-[15px] font-medium transition-colors duration-200',
                    ringButton,
                    active ? 'text-primary' : 'text-foreground/80 hover:bg-foreground/[0.12] hover:text-foreground',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-primary/10 ring-1 ring-primary/20"
                      transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {link.name}
                </a>
              );
            })}
            <a
              href={RESUME_URL}
              {...resumeProps}
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[15px] font-medium text-foreground/80 transition-colors hover:bg-foreground/[0.12] hover:text-foreground',
                ringButton,
              )}
            >
              Resume <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Search sections and actions"
              className={cn(
                'hidden h-10 items-center gap-2 rounded-full border border-border bg-card/60 px-4 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground sm:flex',
                ringButton,
              )}
            >
              <Search className="h-4 w-4" aria-hidden />
              <span className="hidden min-w-[3.5rem] text-left 2xl:inline">Search</span>
              <span className="hidden items-center gap-1 font-mono text-[11px] md:flex">
                <kbd className="rounded-md border border-border bg-background/60 px-1.5 py-0.5">{MOD_KEY_LABEL}</kbd>
                <kbd className="rounded-md border border-border bg-background/60 px-1.5 py-0.5">K</kbd>
              </span>
            </button>

            {/* Span carries the tooltip because a disabled button receives no hover events. */}
            <span title={voiceLabel} className="flex">
              <button
                type="button"
                onClick={toggleVoice}
                disabled={!voiceSupported}
                aria-label={voiceLabel}
                aria-pressed={voiceSupported ? listening : undefined}
                className={cn(roundButton, listening && 'border-primary text-primary')}
              >
                {listening && (
                  <span
                    className={cn(
                      'absolute inset-[-3px] rounded-full border-2 border-primary/70',
                      !reduceMotion && 'animate-ping',
                    )}
                    aria-hidden
                  />
                )}
                <Mic className="h-[18px] w-[18px]" aria-hidden />
              </button>
            </span>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={cn(roundButton, 'xl:hidden')}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-menu"
              aria-label="Mobile"
              initial={reduceMotion ? false : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
              className="mt-2 origin-top rounded-3xl border border-border bg-background/90 p-2 shadow-[0_20px_60px_-20px_hsl(var(--shadow)/0.6)] backdrop-blur-xl xl:hidden"
            >
              {NAV_LINKS.map((link) => {
                const active = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'block rounded-2xl px-4 py-3 text-base font-medium transition-colors',
                      active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
                    )}
                  >
                    {link.name}
                  </a>
                );
              })}
              <a
                href={RESUME_URL}
                {...resumeProps}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-1 rounded-2xl px-4 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
              >
                Resume <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setPaletteOpen(true);
                }}
                className="flex w-full items-center gap-2 rounded-2xl px-4 py-3 text-left text-base font-medium text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
              >
                <Search className="h-4 w-4" aria-hidden /> Search
              </button>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} links={NAV_LINKS} actions={actions} onSelect={goTo} />
    </header>
  );
}
