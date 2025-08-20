import { Section } from './section';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Calendar, MapPin } from 'lucide-react';

const experienceList = [
  {
    company: 'ICT Academy',
    role: 'RPA Training Intern',
    period: 'Dec 2024 - Jan 2025 · 2 mos',
    location: 'Chennai, Tamil Nadu, India · Hybrid',
    description: 'Completed an internship focused on Robotic Process Automation (RPA), learning automation concepts, bot development, and workflow optimization to enhance efficiency in business processes.',
  },
  {
    company: 'IIG Varsity',
    role: 'Intern | Core Java',
    period: 'Sep 2024 - Oct 2024 · 2 mos',
    location: 'Bhubaneswar, Odisha, India · On-site',
    description: 'Gained hands-on experience in Core Java and applied skills to develop a GUI Project, enhancing understanding of object-oriented programming and user interface design.',
  },
  {
    company: 'Glucian',
    role: 'Intern',
    period: 'Jan 2023 - Mar 2023 · 3 mos',
    location: 'Bhubaneswar, Odisha, India · On-site',
    description: 'Contributed to various projects, gaining practical industry experience and strengthening technical skills in a professional environment.',
  },
];

export function Experience() {
  return (
    <Section id="experience" title="Experience" className="bg-background/20">
      <div className="space-y-8 max-w-4xl mx-auto">
        {experienceList.map((exp, index) => (
          <Card key={index} className="flex flex-col md:flex-row items-start gap-6 p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <div className="flex-grow">
              <CardHeader className="p-0">
                <CardTitle className="text-xl">{exp.role}</CardTitle>
                <CardDescription className="text-base text-muted-foreground">{exp.company}</CardDescription>
              </CardHeader>
              <CardContent className="p-0 mt-2">
                <div className="flex flex-col sm:flex-row gap-x-4 gap-y-1 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4" />
                        <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <MapPin className="h-4 w-4" />
                        <span>{exp.location}</span>
                    </div>
                </div>
                <p className="text-foreground/90">{exp.description}</p>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
