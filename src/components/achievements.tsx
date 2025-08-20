import { Section } from './section';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const achievementsList = [
  {
    title: 'Managed multiple YouTube Channels',
    content: 'Created and managed content across different niches successfully, growing audience engagement and viewership.',
  },
  {
    title: 'Built AI-driven Freelancing Platform (Project)',
    content: 'Developed a full-stack platform featuring real-time chat, AI-assisted proposal writing, and separate dashboards for freelancers and clients.',
  },
];

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements" className="bg-background/20">
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {achievementsList.map((item, index) => (
            <AccordionItem value={`item-${index}`} key={item.title}>
              <AccordionTrigger className="text-left hover:no-underline text-lg">
                {item.title}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {item.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}
