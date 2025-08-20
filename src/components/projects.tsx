import { Section } from './section';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Github } from 'lucide-react';

const projectsList = [
  {
    title: 'AI-driven Freelancing Platform',
    description: 'A full-stack platform with real-time chat, AI-assisted proposal writing, and separate dashboards for freelancers and clients.',
    githubUrl: 'https://github.com/RohanD890/ai-freelancer-platform',
    tags: ['React', 'Node.js', 'AI', 'Full-stack'],
  },
  {
    title: 'E-commerce Website',
    description: 'A feature-rich online store with product management, shopping cart, and payment gateway integration.',
    githubUrl: 'https://github.com/RohanD890/ecommerce-project',
    tags: ['MERN', 'E-commerce', 'Stripe'],
  },
  {
    title: 'Portfolio Website',
    description: 'A personal portfolio to showcase my skills and projects, built with Next.js and Tailwind CSS.',
    githubUrl: 'https://github.com/RohanD890/portfolio-nextjs',
    tags: ['Next.js', 'TailwindCSS', 'Three.js'],
  },
];

export function Projects() {
  return (
    <Section id="projects" title="My Projects">
      <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {projectsList.map((project) => (
          <Card key={project.title} className="bg-card/50 backdrop-blur-sm border-border/50 overflow-hidden transform hover:-translate-y-2 transition-all duration-300 flex flex-col">
            <CardContent className="p-6 flex flex-col flex-grow">
              <CardTitle className="mb-2">{project.title}</CardTitle>
              <CardDescription className="mb-4 text-muted-foreground flex-grow">{project.description}</CardDescription>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-primary-foreground bg-primary/80 last:mr-0 mr-1">
                    {tag}
                  </span>
                ))}
              </div>
              <Button asChild variant="outline">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" /> View on GitHub
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
