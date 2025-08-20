'use client';

import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Github, Linkedin, Mail, Download } from 'lucide-react';
import { useState, useEffect } from 'react';

const Typewriter = ({ text, speed = 30 }: { text: string; speed?: number }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      let i = 0;
      const typingInterval = setInterval(() => {
        if (i < text.length) {
          setDisplayedText(text.substring(0, i + 1));
          i++;
        } else {
          clearInterval(typingInterval);
        }
      }, speed);

      return () => {
        clearInterval(typingInterval);
      };
    }
  }, [text, speed, isMounted]);

  if (!isMounted) {
    return <p className="mt-4 text-md md:text-lg text-accent-foreground/80 max-w-2xl mx-auto">{text}</p>;
  }

  return <p className="mt-4 text-md md:text-lg text-accent-foreground/80 max-w-2xl mx-auto">{displayedText}</p>;
};

export function Hero() {
  const { toast } = useToast();
  const newDescription = "Python Developer | React | UI/UX & Graphic Designer | Freelancer | I build scalable web apps & engaging designs. Open for freelance web, UI/UX & graphic design projects. Let’s work together — DM to connect!";

  const copyEmail = () => {
    navigator.clipboard
      .writeText('rohandas.contact@gmail.com')
      .then(() => {
        toast({
          title: 'Email Copied!',
          description: 'rohandas.contact@gmail.com is now in your clipboard.',
        });
      })
      .catch((err) => {
        console.error('Failed to copy email: ', err);
        toast({
          variant: 'destructive',
          title: 'Copy Failed',
          description: 'Could not copy email to clipboard.',
        });
      });
  };

  return (
    <section
      id="about"
      className="h-screen min-h-[700px] flex flex-col justify-center items-center text-center relative z-10 px-4"
    >
      <div className="max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-300 py-2">
          Rohan Das
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground">
          Aspiring Developer | MERN & Python Enthusiast
        </p>
        <Typewriter text={newDescription} />
        <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
          <Button onClick={copyEmail}>
            <Mail className="mr-2 h-4 w-4" /> Contact
          </Button>
          <Button
            asChild
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <a href="/resume.pdf" download>
              <Download className="mr-2 h-4 w-4" /> Download Resume
            </a>
          </Button>
        </div>
        <div className="flex justify-center gap-6 mt-8">
          <a
            href="https://github.com/RohanD890"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="text-muted-foreground hover:text-primary transition-transform duration-300 hover:scale-110"
          >
            <Github size={28} />
          </a>
          <a
            href="https://www.linkedin.com/in/rohan-das-28389a232/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="text-muted-foreground hover:text-primary transition-transform duration-300 hover:scale-110"
          >
            <Linkedin size={28} />
          </a>
        </div>
      </div>
    </section>
  );
}
