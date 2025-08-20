import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Skills } from '@/components/skills';
import { Projects } from '@/components/projects';
import { Education } from '@/components/education';
import { CareerGoals } from '@/components/career-goals';
import { Experience } from '@/components/experience';
import { Achievements } from '@/components/achievements';
import { Certifications } from '@/components/certifications';
import { Strengths } from '@/components/strengths';
import ThreeScene from '@/components/three-scene';
import { BackToTop } from '@/components/back-to-top';
import { Footer } from '@/components/footer';

export default function Portfolio() {
  return (
    <div className="relative bg-background text-foreground selection:bg-primary/40">
      <ThreeScene />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Hero />
          <Skills />
          <Projects />
          <Education />
          <Experience />
          <CareerGoals />
          <Achievements />
          <Certifications />
          <Strengths />
        </main>
        <Footer />
      </div>
      <BackToTop />
    </div>
  );
}
