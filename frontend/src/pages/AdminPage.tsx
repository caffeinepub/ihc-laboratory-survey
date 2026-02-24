import { useState } from 'react';
import SurveyLayout from '../components/SurveyLayout';
import AdminHeader from '../components/admin/AdminHeader';
import ResponsesTable from '../components/admin/ResponsesTable';
import ResponseDetailView from '../components/admin/ResponseDetailView';
import DownloadButton from '../components/admin/DownloadButton';
import { useGetAllResponses } from '../hooks/useQueries';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import type { SurveyResponse } from '../backend';

export default function AdminPage() {
  const { data: responses, isLoading, error } = useGetAllResponses();
  const [selectedResponse, setSelectedResponse] = useState<SurveyResponse | null>(null);

  if (isLoading) {
    return (
      <SurveyLayout>
        <Card>
          <CardContent className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-3 text-lg">Loading responses...</span>
          </CardContent>
        </Card>
      </SurveyLayout>
    );
  }

  if (error) {
    return (
      <SurveyLayout>
        <Card className="border-destructive">
          <CardContent className="py-8">
            <p className="text-destructive text-center">
              Error loading responses: {error instanceof Error ? error.message : 'Unknown error'}
            </p>
          </CardContent>
        </Card>
      </SurveyLayout>
    );
  }

  return (
    <SurveyLayout>
      <div className="space-y-6">
        <AdminHeader />
        
        {selectedResponse ? (
          <ResponseDetailView
            response={selectedResponse}
            onBack={() => setSelectedResponse(null)}
          />
        ) : (
          <>
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                Survey Responses ({responses?.length || 0})
              </h2>
              {responses && responses.length > 0 && (
                <DownloadButton responses={responses} />
              )}
            </div>
            
            {responses && responses.length > 0 ? (
              <ResponsesTable
                responses={responses}
                onSelectResponse={setSelectedResponse}
              />
            ) : (
              <Card>
                <CardContent className="py-12 text-center text-gray-500 dark:text-gray-400">
                  No survey responses yet. Responses will appear here once users submit the survey.
                </CardContent>
              </Card>
            )}
          </>
        )}
      </div>
    </SurveyLayout>
  );
}
