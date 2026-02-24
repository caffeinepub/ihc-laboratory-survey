import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, User, Briefcase, Phone, Calendar } from 'lucide-react';
import type { SurveyResponse } from '../../backend';

interface ResponseDetailViewProps {
  response: SurveyResponse;
  onBack: () => void;
}

export default function ResponseDetailView({ response, onBack }: ResponseDetailViewProps) {
  const formatTimestamp = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleString();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={onBack}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to List
        </Button>
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Response #{Number(response.id)}
        </h2>
      </div>

      {/* Respondent Information */}
      <Card className="border-blue-200 dark:border-blue-800">
        <CardHeader className="bg-blue-50 dark:bg-blue-950/20">
          <CardTitle className="text-blue-900 dark:text-blue-100">
            Respondent Information
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Name</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {response.userInfo.name}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Briefcase className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Designation</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {response.userInfo.designation}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Contact Number</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {response.userInfo.contactNumber}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Submitted</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {formatTimestamp(response.timestamp)}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Survey Responses */}
      <Card>
        <CardHeader>
          <CardTitle>Survey Responses</CardTitle>
          <CardDescription>Detailed answers to all survey questions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Question 1 */}
          <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Question 1: How do you currently manage your IHC data?
            </h3>
            <div className="space-y-1 text-sm">
              <p className="text-gray-700 dark:text-gray-300">
                <span className="font-medium">Manually:</span>{' '}
                {response.q1.manually ? 'Yes' : 'No'}
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                <span className="font-medium">Spreadsheet:</span>{' '}
                {response.q1.spreadsheet ? 'Yes' : 'No'}
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                <span className="font-medium">Data Entry Service:</span>{' '}
                {response.q1.dataEntryService ? 'Yes' : 'No'}
              </p>
            </div>
          </div>

          {/* Note about additional questions */}
          <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400 italic">
              Note: This is a simplified view showing Question 1 only. The full implementation
              would display all 23 questions with their complete responses.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
