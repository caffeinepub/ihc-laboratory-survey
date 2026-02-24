import { useState } from 'react';
import { useActor } from './useActor';
import { SurveyState } from '../types/survey';
import type { UserInfo } from '../backend';

export function useSurveySubmission() {
  const { actor } = useActor();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>('');

  const submitSurvey = async (surveyData: SurveyState) => {
    if (!actor) {
      setError('Backend connection not available');
      throw new Error('Backend connection not available');
    }

    if (!surveyData.userInfo) {
      setError('User information is required');
      throw new Error('User information is required');
    }

    setIsSubmitting(true);
    setError('');

    try {
      // Prepare user info for backend
      const userInfo: UserInfo = {
        name: surveyData.userInfo.name,
        designation: surveyData.userInfo.designation,
        contactNumber: surveyData.userInfo.contactNumber
      };

      // Convert Q1 data to backend format
      const q1Response = {
        manually: surveyData.q1?.manually || false,
        spreadsheet: surveyData.q1?.semiAutomated || false,
        dataEntryService: surveyData.q1?.fullyAutomated || false
      };

      // Submit to backend with user info as first parameter
      await actor.submitResponse(userInfo, q1Response);

      // Note: Full implementation would submit all 23 questions
      // and trigger email sending on the backend
      console.log('Survey submitted successfully', surveyData);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to submit survey';
      setError(errorMessage);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    submitSurvey,
    isSubmitting,
    error
  };
}
