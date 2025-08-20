import { Section } from './section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, Database, Server, Smartphone, PenTool, LayoutTemplate, Video, FileText, Megaphone } from 'lucide-react';

const skillsList = [
  {
    icon: <Code className="h-8 w-8" />,
    title: 'MERN Stack Development',
    description: 'React, Node.js, Express, MongoDB for full-stack web apps.',
    color: 'from-pink-500 to-purple-500',
  },
  {
    icon: <Smartphone className="h-8 w-8" />,
    title: 'Python Development',
    description: 'Django, NumPy, Pandas, Flask.',
    color: 'from-green-400 to-blue-500',
  },
  {
    icon: <Server className="h-8 w-8" />,
    title: 'React & Node.js',
    description: 'Building interactive UIs and scalable server-side applications.',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: <Database className="h-8 w-8" />,
    title: 'Firebase & Backend APIs',
    description: 'Realtime databases, authentication, and creating robust backend APIs.',
    color: 'from-red-500 to-yellow-500',
  },
  {
    icon: <PenTool className="h-8 w-8" />,
    title: 'Graphic Design',
    description: 'Creating visual concepts to communicate ideas that inspire, inform, and captivate.',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    icon: <LayoutTemplate className="h-8 w-8" />,
    title: 'UI/UX Design',
    description: 'Designing user-friendly interfaces that enhance user satisfaction and experience.',
    color: 'from-sky-400 to-cyan-300',
  },
  {
    icon: <Video className="h-8 w-8" />,
    title: 'Video Editing',
    description: 'Assembling recorded raw material into a finished product that\'s suitable for broadcasting.',
    color: 'from-rose-500 to-pink-500',
  },
  {
    icon: <FileText className="h-8 w-8" />,
    title: 'Content Creation',
    description: 'Generating topic ideas that appeal to your buyer persona, creating written or visual content.',
    color: 'from-amber-500 to-yellow-500',
  },
   {
    icon: <Megaphone className="h-8 w-8" />,
    title: 'Digital Marketing',
    description: 'Utilizing online marketing tactics such as social media marketing, and email marketing.',
    color: 'from-teal-400 to-green-400',
  },
];

export function Skills() {
  return (
    <Section id="skills" title="My Skillset">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillsList.map((skill) => (
          <Card
            key={skill.title}
            className="text-center bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 hover:bg-card/70 transition-all duration-300 transform hover:-translate-y-2"
          >
            <CardHeader>
              <div className={`mx-auto bg-gradient-to-br ${skill.color} text-white p-4 rounded-full w-fit mb-4`}>
                {skill.icon}
              </div>
              <CardTitle>{skill.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{skill.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
