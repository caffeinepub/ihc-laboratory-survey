import { ReactNode } from 'react';
import { Heart } from 'lucide-react';

interface SurveyLayoutProps {
  children: ReactNode;
}

export default function SurveyLayout({ children }: SurveyLayoutProps) {
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname || 'ihc-survey')
    : 'ihc-survey';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <header className="bg-white dark:bg-gray-800 border-b border-blue-100 dark:border-gray-700 shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-blue-900 dark:text-blue-100">
            IHC Laboratory Survey
          </h1>
          <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
            Immunohistochemistry Laboratory Practice Assessment
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {children}
      </main>

      <footer className="bg-white dark:bg-gray-800 border-t border-blue-100 dark:border-gray-700 mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600 dark:text-gray-400">
          <p className="flex items-center justify-center gap-1">
            © {new Date().getFullYear()} | Built with{' '}
            <Heart className="text-red-500 inline fill-red-500" size={14} /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
