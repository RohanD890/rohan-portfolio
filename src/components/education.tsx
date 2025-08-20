import { Section } from './section';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { GraduationCap } from 'lucide-react';

export function Education() {
  return (
    <Section id="education" title="Education" className="bg-background/20">
      <div className="flex justify-center">
        <Card className="w-full max-w-md text-center border-2 border-primary/20 shadow-lg">
          <CardHeader>
            <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit mb-2">
              <GraduationCap className="h-8 w-8" />
            </div>
            <CardTitle className="text-2xl">Bachelor’s in Computer Science</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-lg"></p>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
