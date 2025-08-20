import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, title, children, className }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-16 md:py-20 lg:py-24 border-t border-border/10',
        className
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 md:mb-14 text-center text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 to-neutral-400">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
