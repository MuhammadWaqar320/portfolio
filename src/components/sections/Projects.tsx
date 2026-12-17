import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Eye,
  Github,
  Globe,
  LayoutGrid,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import ProjectCover from '@/components/ProjectCover';
import SectionBackground from '@/components/SectionBackground';
import SectionHeading from '@/components/SectionHeading';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { projects, type Project, type ProjectFilter } from '@/data/projects';
import { cn } from '@/lib/utils';
import '@/styles/sections.css';

type FilterKey = 'all' | ProjectFilter;

// `chip: false` keeps the category badge on cards but hides its filter chip.
const FILTERS: { key: FilterKey; label: string; badge?: string; icon?: LucideIcon; chip?: boolean }[] = [
  { key: 'all', label: 'All' },
  { key: 'web', label: 'Web Apps', badge: 'Web App', icon: Globe },
  { key: 'enterprise', label: 'Enterprise', badge: 'Enterprise', icon: Building2, chip: false },
  { key: 'ai', label: 'AI / GenAI', badge: 'AI / GenAI', icon: Sparkles, chip: false },
  { key: 'mobile', label: 'Mobile', badge: 'Mobile', icon: Smartphone },
  { key: 'others', label: 'Others', badge: 'Others', icon: LayoutGrid, chip: false },
];

/** All public repositories, opened by "View More Projects". */
const REPOS_URL = 'https://github.com/MuhammadWaqar320?tab=repositories';

const chipBase =
  'inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);


  return (
    <section id="projects" className="relative isolate py-10 md:py-14">
      <SectionBackground variant="aurora" />
      <div className="mx-auto w-full max-w-[1740px] px-6 md:px-12">
        <SectionHeading
          prompt="projects"
          title="Featured Projects"
          subtitle="Platforms and products I have worked on across my roles."
          align="center"
          className="mb-10"
        />

        <motion.div layout className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={() => setSelected(project)} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex justify-center">
          <a
            href={REPOS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(chipBase, 'border-primary/50 text-primary hover:bg-primary/10')}
          >
            <Eye aria-hidden className="h-4 w-4" />
            View More Projects
            <ArrowRight aria-hidden className="h-4 w-4" />
          </a>
        </div>
      </div>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const meta = FILTERS.find((f) => f.key === project.filter);
  const BadgeIcon = meta?.icon;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="bento-card group flex flex-col overflow-hidden hover:-translate-y-1.5"
    >
      {/* Cover art with category badge and live-site shortcut */}
      <div className="relative h-48 shrink-0 overflow-hidden sm:h-52">
        <ProjectCover kind={project.cover} gradient={project.imageColor} image={project.image} imageFit={project.imageFit} alt={`${project.title} screenshot`} />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-lg bg-background/80 px-3 py-1.5 text-xs font-semibold text-foreground backdrop-blur-sm">
          {BadgeIcon && <BadgeIcon aria-hidden className="h-3.5 w-3.5 text-primary" />}
          {meta?.badge}
        </span>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold leading-snug text-foreground">{project.title}</h3>
        <p className="mt-2 line-clamp-2 text-[0.95rem] leading-relaxed text-muted-foreground">{project.summary}</p>

        <ul className="mb-5 mt-4 flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-border bg-background/50 px-2.5 py-1 text-xs text-muted-foreground"
            >
              {tag}
            </li>
          ))}
          {project.tags.length > 3 && (
            <li className="rounded-md px-1.5 py-1 text-xs text-muted-foreground/70">+{project.tags.length - 3}</li>
          )}
        </ul>

        <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
          <button
            type="button"
            onClick={onOpen}
            className="group/btn -my-2 inline-flex items-center gap-1.5 rounded-md py-2 text-sm font-semibold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            View Details
            <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </button>
          {project.codeUrl ? (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code`}
              className="-my-2 inline-flex items-center gap-1.5 rounded-md py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Github aria-hidden className="h-4 w-4" />
              View Code
            </a>
          ) : project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="-my-2 inline-flex items-center gap-1.5 rounded-md py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Globe aria-hidden className="h-4 w-4" />
              Visit Site
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

/** Full project details: description, key contributions, tags and links. */
function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <Dialog open={!!project} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90dvh] max-w-3xl overflow-y-auto p-0">
        {project && (
          <>
            <div className="relative h-48 overflow-hidden sm:h-60">
              <ProjectCover kind={project.cover} gradient={project.imageColor} image={project.image} imageFit={project.imageFit} alt={`${project.title} screenshot`} />
            </div>
            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">{project.category}</p>
              <DialogTitle className="mt-2 font-display text-4xl font-normal leading-tight text-foreground">
                {project.title}
              </DialogTitle>
              <DialogDescription className="mt-1 text-base text-foreground/75">{project.subtitle}</DialogDescription>

              <p className="mt-5 leading-relaxed text-muted-foreground">{project.description}</p>

              <h4 className="mt-7 flex items-center gap-2 font-semibold text-foreground">
                Key contributions
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent font-mono text-xs font-semibold text-accent-foreground">
                  {project.contributions.length}
                </span>
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.contributions.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-muted-foreground">
                    <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-primary" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-7 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-border bg-background/50 px-3.5 py-1.5 font-mono text-xs text-muted-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              {(project.liveUrl || project.codeUrl) && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      Visit site
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {project.codeUrl && (
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Github className="h-4 w-4" />
                      View code
                    </a>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
