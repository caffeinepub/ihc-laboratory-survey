import { useState } from 'react';
import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import SurveyForm from './components/SurveyForm';
import SurveyConfirmation from './components/SurveyConfirmation';
import SurveyLayout from './components/SurveyLayout';
import AdminPage from './pages/AdminPage';

// Root route with layout
const rootRoute = createRootRoute({
  component: () => <Outlet />
});

// Survey route
const surveyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: SurveyPage
});

// Admin route
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminPage
});

const routeTree = rootRoute.addChildren([surveyRoute, adminRoute]);

const router = createRouter({ routeTree });

function SurveyPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <SurveyLayout>
      {!isSubmitted ? (
        <SurveyForm onSubmitSuccess={() => setIsSubmitted(true)} />
      ) : (
        <SurveyConfirmation />
      )}
    </SurveyLayout>
  );
}

function App() {
  return <RouterProvider router={router} />;
}

export default App;
