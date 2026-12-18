import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileText, Loader2, Mail, MapPin } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa6';
import { SiGithub } from 'react-icons/si';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import LocalClock from '@/components/LocalClock';
import SectionBackground from '@/components/SectionBackground';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { LOCATION, RESUME_URL, SOCIAL_LINKS } from '@/data/profile';
import { useReveal } from '@/hooks/use-reveal';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters)')
    .max(80, 'Name is too long (80 characters max)'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address')
    .max(120, 'Email is too long')
    .email('Please enter a valid email address, like you@example.com'),
  subject: z
    .string()
    .trim()
    .min(5, 'Subject must be at least 5 characters')
    .max(120, 'Subject is too long (120 characters max)'),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters')
    .max(2000, 'Message is too long (2000 characters max)'),
  // Honeypot: real visitors never see or fill this; simple bots do.
  website: z.string().max(0).optional(),
});

type ContactValues = z.infer<typeof formSchema>;

/**
 * Where messages are posted: a Formspree form (a public endpoint, not a secret; it ships in the
 * browser bundle either way). VITE_CONTACT_ENDPOINT overrides it, e.g. to point at another form.
 * Vite bakes env vars in at build time, so changing the variable on the host needs a fresh build.
 */
const DEFAULT_CONTACT_ENDPOINT = 'https://formspree.io/f/xaejbzyr';
const CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || DEFAULT_CONTACT_ENDPOINT;

async function sendMessage(values: ContactValues, to: string): Promise<'sent' | 'mailto'> {
  if (CONTACT_ENDPOINT) {
    const res = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        _replyto: values.email,
        subject: values.subject,
        message: values.message,
      }),
    });
    if (!res.ok) throw new Error(`Request failed (${res.status})`);
    return 'sent';
  }

  const body = `${values.message}\n\n— ${values.name} (${values.email})`;
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
  return 'mailto';
}

// Contact details live in data/profile.ts (from the resume).
const EMAIL = SOCIAL_LINKS.email.handle;
const PHONE = SOCIAL_LINKS.whatsapp.handle;

const FIELD_CLASS = 'border-border bg-background/50 text-foreground placeholder:text-muted-foreground/50 focus-visible:ring-primary';

export default function Contact() {
  const { toast } = useToast();
  const reveal = useReveal();
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const form = useForm<ContactValues>({
    resolver: zodResolver(formSchema),
    // Validate only when Send is clicked; after that, fields re-check as the visitor fixes them.
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      website: '',
    },
  });
  const { isSubmitting } = form.formState;

  async function onSubmit(values: ContactValues) {
    // Honeypot filled in: pretend success, send nothing.
    if (values.website) {
      form.reset();
      return;
    }
    try {
      const result = await sendMessage(values, EMAIL);
      toast(
        result === 'sent'
          ? { title: 'Message sent!', description: "Thanks for reaching out. I'll get back to you shortly." }
          : { title: 'Opening your email app', description: 'Press send there to deliver your message.' },
      );
      form.reset();
    } catch {
      toast({
        title: 'Could not send your message',
        description: `Please try again, or email me directly at ${EMAIL}.`,
        variant: 'destructive',
      });
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast({ title: 'Email copied', description: EMAIL });
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: 'Could not copy', description: 'Please copy the address manually.', variant: 'destructive' });
    }
  }

  return (
    <section id="contact" className="relative isolate py-10 md:py-14">
      <SectionBackground variant="network" />
      <div className="mx-auto w-full max-w-[1740px] space-y-6 px-6 md:px-12">
        {/* Intro card (layout follows the reference contact block) */}
        <motion.div
          {...reveal()}
          className="relative overflow-hidden rounded-[2rem] border border-border bg-card/70 p-8 shadow-[0_0_80px_-30px_hsl(var(--primary)/0.4)] backdrop-blur-sm md:p-14"
        >
          <div aria-hidden className="contact-glow pointer-events-none absolute inset-0" />
          <div className="relative grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="font-mono text-sm tracking-wide text-primary/70">
                <span className="text-primary">$</span> cd ~/contact <span className="cursor-block" aria-hidden />
              </p>
              <h2 className="mt-6 font-display text-5xl leading-[1.02] text-foreground md:text-7xl">
                Let's talk about
                <br />
                <span className="italic text-primary">your project.</span>
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Have a project, a role or an idea in mind? I'd love to hear about it.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={SOCIAL_LINKS.email.href}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_8px_30px_-8px_hsl(var(--primary)/0.7)] transition-all hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <Mail className="h-4 w-4" />
                  Say hello
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? 'Email copied' : `Copy email address ${EMAIL}`}
                  className="inline-flex h-12 max-w-full items-center gap-2 rounded-full border border-border px-5 font-mono text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {copied ? <Check className="h-4 w-4 shrink-0 text-primary" /> : <Copy className="h-4 w-4 shrink-0" />}
                  <span className="truncate" aria-live="polite">{copied ? 'Copied' : EMAIL}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col">
              <ul className="space-y-3">
                <ContactRow iconClass="text-[#181717] dark:text-white" icon={<SiGithub className="h-5 w-5" />} label={SOCIAL_LINKS.github.label} value={SOCIAL_LINKS.github.handle} href={SOCIAL_LINKS.github.href} external />
                <ContactRow iconClass="text-[#0A66C2] dark:text-[#4A9BEA]" icon={<FaLinkedin className="h-5 w-5" />} label={SOCIAL_LINKS.linkedin.label} value={SOCIAL_LINKS.linkedin.handle} href={SOCIAL_LINKS.linkedin.href} external />
                <ContactRow iconClass="text-[#E5402A]" icon={<FileText className="h-5 w-5" />} label="Resume" value="View or download the PDF" href={RESUME_URL} external />
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm text-muted-foreground lg:mt-auto lg:pt-10">
                <span className="inline-flex items-center gap-2">
                  <MapPin aria-hidden className="h-4 w-4 text-primary" />
                  {LOCATION.label}
                </span>
                <LocalClock timeZone={LOCATION.timeZone} shortZone={LOCATION.shortZone} className="inline-flex items-center gap-2" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form card */}
        <motion.div {...reveal({ delay: 0.1 })} className="bento-card p-8 md:p-12">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <span className="text-primary">&gt;</span> Send a message
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              or WhatsApp{' '}
              <a href={SOCIAL_LINKS.whatsapp.href} target="_blank" rel="noopener noreferrer" className="-my-2 inline-block py-2 text-primary hover:underline">
                {PHONE}
              </a>
            </p>
          </div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="relative space-y-6">
              {/* Honeypot (hidden from people and screen readers) */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
                {...form.register('website')}
              />
              <div className="grid gap-6 md:grid-cols-3">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground">Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" autoComplete="name" maxLength={80} className={FIELD_CLASS} {...field} />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground">Email</FormLabel>
                      <FormControl>
                        <Input type="email" inputMode="email" placeholder="you@example.com" autoComplete="email" maxLength={120} className={FIELD_CLASS} {...field} />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground">Subject</FormLabel>
                      <FormControl>
                        <Input placeholder="Project Inquiry" maxLength={120} className={FIELD_CLASS} {...field} />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground">Message</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Tell me about your project..."
                        maxLength={2000}
                        className={`min-h-[150px] resize-none ${FIELD_CLASS}`}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-12 w-full rounded-full bg-primary px-8 text-primary-foreground hover:bg-primary/90 md:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 aria-hidden className="mr-2 h-4 w-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  'Send Message'
                )}
              </Button>
            </form>
          </Form>
        </motion.div>
      </div>
    </section>
  );
}

function ContactRow({ icon, iconClass = 'text-primary', label, value, href, external }: { icon: ReactNode; iconClass?: string; label: string; value: string; href?: string; external?: boolean }) {
  const content = (
    <>
      <span className={cn('flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-accent/50', iconClass)}>
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-foreground">{label}</span>
        <span className="block truncate text-sm text-muted-foreground">{value}</span>
      </span>
      {href && (
        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      )}
    </>
  );
  const rowClass = 'group flex items-center gap-4 rounded-2xl border border-border bg-background/40 p-4 transition-colors';

  return (
    <li>
      {href ? (
        <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`${rowClass} hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}>
          {content}
        </a>
      ) : (
        <div className={rowClass}>{content}</div>
      )}
    </li>
  );
}
