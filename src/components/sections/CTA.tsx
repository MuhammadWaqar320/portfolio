import { motion } from 'framer-motion';
import { Rocket, Sparkles, Smartphone, MessageSquare } from 'lucide-react';
import SectionBackground from '@/components/SectionBackground';
import { Button } from '@/components/ui/button';
import { useReveal } from '@/hooks/use-reveal';
import { RESUME_URL } from '@/data/profile';
import { scrollToHash } from '@/lib/scroll';

const SERVICES = [
  { icon: Rocket, title: 'Full-Stack Delivery', desc: 'End-to-end features with Node.js, Express.js and NestJS.' },
  { icon: Smartphone, title: 'Web & Mobile', desc: 'React.js, Angular, Next.js and React Native.' },
  { icon: Sparkles, title: 'GenAI & Agents', desc: 'LLM integration, AI agents and agentic workflows.' },
  { icon: MessageSquare, title: 'Agile Collaboration', desc: 'Scrum teams, designers, QA and stakeholders.' },
];

export default function CTA() {
  const reveal = useReveal();

  return (
    <section className="relative isolate py-10 md:py-14">
      <SectionBackground variant="ripples" />

      <div className="mx-auto w-full max-w-[1740px] px-6 text-center md:px-12">
        <div className="mx-auto max-w-3xl space-y-8">
          <motion.h2 {...reveal()} className="font-display text-5xl leading-[1.05] text-foreground md:text-7xl">
            Let's Build Something <br />
            <span className="italic text-primary">Together.</span>
          </motion.h2>

          <motion.p {...reveal({ delay: 0.1 })} className="text-lg text-muted-foreground">
            Whether you need a full-stack engineer for a web, mobile or GenAI product, or a frontend-focused engineer for an enterprise application, I'd be glad to help.
          </motion.p>

          <ul className="grid grid-cols-2 gap-4 py-6 md:grid-cols-4">
            {SERVICES.map(({ icon: Icon, title, desc }, i) => (
              <motion.li key={title} {...reveal({ delay: 0.15 + i * 0.08 })} className="bento-card flex flex-col items-center gap-3 p-5">
                <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-accent/50 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-foreground">{title}</h3>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </motion.li>
            ))}
          </ul>

          <motion.div {...reveal({ delay: 0.3 })} className="flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              onClick={() => scrollToHash('#contact')}
              className="h-14 rounded-full bg-primary px-8 text-base text-primary-foreground hover:bg-primary/90"
            >
              Hire Me Now
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-14 rounded-full border-border px-8 text-base hover:bg-accent/40"
            >
              <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                View Resume
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
