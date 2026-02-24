import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export default function SurveyConfirmation() {
  return (
    <Card className="shadow-lg border-green-100 dark:border-green-900">
      <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
          <div>
            <CardTitle className="text-green-900 dark:text-green-100">
              Survey Submitted Successfully
            </CardTitle>
            <CardDescription className="text-green-700 dark:text-green-300">
              Thank you for completing the IHC Laboratory Survey
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <p className="text-gray-700 dark:text-gray-300">
            Your responses have been successfully recorded and stored in our system.
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            We appreciate your time and valuable input in helping us understand IHC laboratory practices.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
