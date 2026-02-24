import { Progress } from '@/components/ui/progress';

interface ProgressIndicatorProps {
  currentQuestion: number;
  totalQuestions: number;
}

export default function ProgressIndicator({ currentQuestion, totalQuestions }: ProgressIndicatorProps) {
  const percentage = (currentQuestion / totalQuestions) * 100;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-blue-100 dark:border-gray-700">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
          Progress
        </span>
        <span className="text-sm text-blue-700 dark:text-blue-300">
          Question {currentQuestion} of {totalQuestions}
        </span>
      </div>
      <Progress value={percentage} className="h-2" />
      <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
        {Math.round(percentage)}% Complete
      </p>
    </div>
  );
}
