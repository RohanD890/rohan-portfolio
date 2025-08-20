'use client';

import { Github } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border/20 relative z-10 bg-background">
      <div className="container mx-auto px-4 md:px-6 text-center text-muted-foreground">
        <p>&copy; {currentYear} Rohan Das. All Rights Reserved.</p>
        <div className="flex justify-center mt-4">
          <a
            href="https://github.com/RohanD890"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Github />
          </a>
        </div>
      </div>
    </footer>
  );
}
