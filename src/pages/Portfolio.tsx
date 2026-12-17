import Navigation from '@/components/Navigation';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import StackOrbit from '@/components/sections/StackOrbit';
import Testimonials from '@/components/sections/Testimonials';
import CTA from '@/components/sections/CTA';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

export default function Portfolio() {
  return (
    <div className="relative isolate flex min-h-[100dvh] flex-col overflow-x-hidden bg-background text-foreground">
      <div className="page-noise pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <Navigation />
      <main className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <StackOrbit />
        <Testimonials />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
