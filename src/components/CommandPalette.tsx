import type { ReactNode } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Command as CommandPrimitive } from 'cmdk';
import {
  Briefcase,
  Folder,
  Hash,
  House,
  Layers,
  Mail,
  Search,
  User,
} from 'lucide-react';
import { DialogDescription, DialogOverlay, DialogPortal, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

export interface PaletteLink {
  name: string;
  href: string;
}

export interface PaletteAction {
  id: string;
  label: string;
  icon: ReactNode;
  /** Short mono hint shown on the right (like the path on section rows). */
  hint: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  links: PaletteLink[];
  actions: PaletteAction[];
  onSelect: (href: string) => void;
}

const SECTION_ICONS: Record<string, ReactNode> = {
  '#hero': <House />,
  '#about': <User />,
  '#experience': <Briefcase />,
  '#projects': <Folder />,
  '#skills': <Layers />,
  '#contact': <Mail />,
};

const HOME: PaletteLink = { name: 'Home', href: '#hero' };

const itemClass = cn(
  'group relative flex h-[72px] cursor-pointer select-none items-center gap-4 rounded-2xl px-4 text-lg outline-none transition-colors',
  'text-muted-foreground data-[selected=true]:bg-accent data-[selected=true]:text-foreground',
);
const tileClass = cn(
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-card/60 text-muted-foreground transition-colors [&_svg]:h-5 [&_svg]:w-5',
  'group-data-[selected=true]:border-primary/70 group-data-[selected=true]:text-primary',
);
const hintClass = 'ml-auto truncate pl-3 font-mono text-sm text-muted-foreground';
const headingClass =
  '[&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:pb-3 [&_[cmdk-group-heading]]:pt-5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.25em] [&_[cmdk-group-heading]]:text-muted-foreground';

const Kbd = ({ children, className }: { children: ReactNode; className?: string }) => (
  <kbd
    className={cn(
      'inline-flex h-7 min-w-7 items-center justify-center rounded-md border border-border bg-card/70 px-1.5 font-mono text-xs text-muted-foreground',
      className,
    )}
  >
    {children}
  </kbd>
);

/**
 * Ctrl/Cmd+K palette (cmdk in a Radix dialog): blurred backdrop, big rounded card,
 * search row with an esc badge, tall rows with icon tile and mono path, key-hint footer.
 * Arrow keys move, Enter runs, Esc closes. The entrance is a CSS zoom/fade that is disabled with reduced motion.
 */
export default function CommandPalette({ open, onOpenChange, links, actions, onSelect }: CommandPaletteProps) {
  const sections = [HOME, ...links];

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className="bg-background/55 backdrop-blur-md" />
        <DialogPrimitive.Content
          aria-describedby="palette-description"
          className={cn(
            'fixed left-1/2 top-[8vh] z-50 w-[calc(100%-1.5rem)] max-w-[960px] -translate-x-1/2 overflow-hidden rounded-[28px] border border-border bg-popover text-popover-foreground shadow-[0_40px_120px_-30px_hsl(var(--shadow)/0.7)] outline-none sm:top-[12vh]',
            'duration-200 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:slide-in-from-top-4 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
            'motion-reduce:animate-none motion-reduce:duration-0',
          )}
        >
          <DialogTitle className="sr-only">Search the portfolio</DialogTitle>
          <DialogDescription id="palette-description" className="sr-only">
            Type to filter pages and actions, use the arrow keys to move and Enter to open.
          </DialogDescription>

          <CommandPrimitive className="flex w-full flex-col" loop>
            <div className="flex items-center gap-4 border-b border-border px-5 sm:px-7" cmdk-input-wrapper="">
              <Search className="h-6 w-6 shrink-0 text-muted-foreground" aria-hidden />
              <CommandPrimitive.Input
                placeholder="Search pages, projects, contact..."
                className="h-[72px] min-w-0 flex-1 bg-transparent text-xl text-foreground caret-primary outline-none placeholder:text-muted-foreground sm:h-20 sm:text-2xl"
              />
              <Kbd className="h-7 shrink-0 px-2 text-sm">esc</Kbd>
            </div>

            <CommandPrimitive.List className={cn('palette-scroll max-h-[min(460px,56vh)] overflow-y-auto overflow-x-hidden px-3 pb-3', headingClass)}>
              <CommandPrimitive.Empty className="py-12 text-center text-base text-muted-foreground">
                Nothing found.
              </CommandPrimitive.Empty>

              <CommandPrimitive.Group heading="Navigate">
                {sections.map((link) => (
                  <CommandPrimitive.Item
                    key={link.href}
                    value={link.name}
                    keywords={[link.href.slice(1)]}
                    onSelect={() => {
                      onOpenChange(false);
                      onSelect(link.href);
                    }}
                    className={itemClass}
                  >
                    <span className={tileClass}>{SECTION_ICONS[link.href] ?? <Hash />}</span>
                    <span className="truncate font-medium">{link.name}</span>
                    <span className={hintClass}>{link.href === '#hero' ? '~/' : `~/${link.href.slice(1)}`}</span>
                  </CommandPrimitive.Item>
                ))}
              </CommandPrimitive.Group>

              <CommandPrimitive.Group heading="Actions">
                {actions.map((action) => (
                  <CommandPrimitive.Item
                    key={action.id}
                    value={action.label}
                    onSelect={() => {
                      onOpenChange(false);
                      action.run();
                    }}
                    className={itemClass}
                  >
                    <span className={tileClass}>{action.icon}</span>
                    <span className="truncate font-medium">{action.label}</span>
                    <span className={hintClass}>{action.hint}</span>
                  </CommandPrimitive.Item>
                ))}
              </CommandPrimitive.Group>
            </CommandPrimitive.List>

            <div className="flex items-center gap-5 border-t border-border bg-card/40 px-5 py-3.5 text-sm text-muted-foreground sm:px-7">
              <span className="flex items-center gap-1.5">
                <Kbd>&uarr;</Kbd>
                <Kbd>&darr;</Kbd>
                <span className="ml-1">navigate</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Kbd>&crarr;</Kbd>
                <span className="ml-1">open</span>
              </span>
              <span className="hidden items-center gap-1.5 sm:flex">
                <Kbd className="px-2">esc</Kbd>
                <span className="ml-1">close</span>
              </span>
            </div>
          </CommandPrimitive>
        </DialogPrimitive.Content>
      </DialogPortal>
    </DialogPrimitive.Root>
  );
}
