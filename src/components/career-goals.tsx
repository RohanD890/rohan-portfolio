import { Section } from './section';
import { Rocket } from 'lucide-react';

export function CareerGoals() {
  return (
    <Section id="career" title="Career Goals">
      <div className="max-w-3xl mx-auto text-center">
        <Rocket className="mx-auto h-12 w-12 text-primary mb-4" />
        <blockquote className="text-xl md:text-2xl font-medium text-foreground/90">
          &ldquo;To become a full-stack developer and build AI-powered platforms that solve real-world problems.&rdquo;
        </blockquote>
      </div>
    </Section>
  );
}
