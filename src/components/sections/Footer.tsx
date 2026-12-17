import { ArrowUp } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa6';
import { SiGithub } from 'react-icons/si';
import { SOCIAL_LINKS } from '@/data/profile';

const linkClass =
  'inline-flex items-center gap-2 rounded-full py-2 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background/60 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[1740px] flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row md:px-12">
        <p>
          &copy; {year} Muhammad Waqar <span className="mx-1.5">&middot;</span> Designed &amp; built with React
        </p>
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-base font-medium text-foreground/80">
          <a href={SOCIAL_LINKS.github.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <SiGithub className="h-4 w-4 text-[#181717] dark:text-white" aria-hidden />
            GitHub
          </a>
          <a href={SOCIAL_LINKS.linkedin.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <FaLinkedin className="h-4 w-4 text-[#0A66C2] dark:text-[#4A9BEA]" aria-hidden />
            LinkedIn
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`group ${linkClass}`}
          >
            Back to top
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" aria-hidden />
          </button>
        </nav>
      </div>
    </footer>
  );
}
