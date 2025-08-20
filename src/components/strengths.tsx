import { Section } from './section';
import { Zap, BrainCircuit, Users, Repeat } from 'lucide-react';
import { Badge } from './ui/badge';

const strengthsList = [
  { icon: <BrainCircuit className="h-6 w-6" />, text: 'Strong problem-solving' },
  { icon: <Zap className="h-6 w-6" />, text: 'Adaptability & quick learner' },
  { icon: <Repeat className="h-6 w-6" />, text: 'Consistency and dedication' },
  { icon: <Users className="h-6 w-6" />, text: 'Communication & collaboration' },
];

export function Strengths() {
  return (
    <Section id="strengths" title="Strengths" className="bg-background/20">
      <div className="max-w-4xl mx-auto">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
            {strengthsList.map((strength) => (
                <div key={strength.text} className="bg-card/50 p-6 rounded-lg flex items-center justify-center gap-4 border border-border/50">
                    <div className="text-primary">{strength.icon}</div>
                    <p className="text-lg font-medium text-foreground/90">{strength.text}</p>
                </div>
            ))}
        </div>
      </div>
    </Section>
  );
}
