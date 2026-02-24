import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Info } from 'lucide-react';

export default function AdminHeader() {
  const currentUrl = typeof window !== 'undefined' ? window.location.origin : '';
  
  return (
    <Card className="border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/20">
      <CardHeader>
        <div className="flex items-start gap-3">
          <Info className="h-6 w-6 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
          <div className="space-y-1">
            <CardTitle className="text-blue-900 dark:text-blue-100">
              Admin Interface
            </CardTitle>
            <CardDescription className="text-blue-700 dark:text-blue-300">
              View and manage all survey responses
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <h3 className="font-semibold text-sm text-blue-900 dark:text-blue-100 mb-1">
            How to Access:
          </h3>
          <p className="text-sm text-blue-800 dark:text-blue-200">
            Add <code className="bg-blue-100 dark:bg-blue-900 px-1.5 py-0.5 rounded font-mono">/admin</code> to your survey URL
          </p>
          <p className="text-xs text-blue-600 dark:text-blue-400 mt-1 font-mono break-all">
            {currentUrl}/admin
          </p>
        </div>
        
        <div>
          <h3 className="font-semibold text-sm text-blue-900 dark:text-blue-100 mb-1">
            Available Features:
          </h3>
          <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1 list-disc list-inside">
            <li>View all survey responses in a sortable table</li>
            <li>Click any response to view complete details</li>
            <li>Download all responses as CSV for analysis</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
