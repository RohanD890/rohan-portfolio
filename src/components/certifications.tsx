import { Section } from './section';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const certificationsList = [
  {
    title: 'Python Development',
    content: 'Completed advanced Python courses with hands-on projects focusing on web scraping, data analysis, and backend development.',
  },
  {
    title: 'Tata - GenAI Powered Data Analytics Job Simulation',
    content: 'ForageForage Issued Aug 2025',
  },
  {
    title: 'RPA Training Certification',
    content: 'Completed training on Robotic Process Automation, learning to automate business processes using RPA tools.',
  },
];

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {certificationsList.map((item, index) => (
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
