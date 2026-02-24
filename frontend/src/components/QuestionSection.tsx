import { ReactNode } from 'react';
import { Separator } from '@/components/ui/separator';

interface QuestionSectionProps {
  title: string;
  children: ReactNode;
}

export default function QuestionSection({ title, children }: QuestionSectionProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-blue-900 dark:text-blue-100 mb-2">
          {title}
        </h2>
        <Separator className="bg-blue-200 dark:bg-blue-800" />
      </div>
      {children}
    </div>
  );
}
