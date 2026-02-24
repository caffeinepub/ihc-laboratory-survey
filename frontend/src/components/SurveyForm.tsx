import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { SurveyState } from '../types/survey';
import ProgressIndicator from './ProgressIndicator';
import RespondentDetails from './questions/RespondentDetails';
import Question1 from './questions/Question1';
import Question2 from './questions/Question2';
import Question3 from './questions/Question3';
import Question4 from './questions/Question4';
import Question5 from './questions/Question5';
import Question6 from './questions/Question6';
import Question7 from './questions/Question7';
import Question8 from './questions/Question8';
import Question9 from './questions/Question9';
import Question10 from './questions/Question10';
import Question11 from './questions/Question11';
import Question12 from './questions/Question12';
import Question13 from './questions/Question13';
import Question14 from './questions/Question14';
import Question15 from './questions/Question15';
import Question16 from './questions/Question16';
import Question17 from './questions/Question17';
import Question18 from './questions/Question18';
import Question19 from './questions/Question19';
import Question20 from './questions/Question20';
import Question21 from './questions/Question21';
import Question22 from './questions/Question22';
import Question23 from './questions/Question23';
import { useSurveySubmission } from '../hooks/useSurveySubmission';

interface SurveyFormProps {
  onSubmitSuccess: () => void;
}

const TOTAL_QUESTIONS = 23;
const TOTAL_PAGES = TOTAL_QUESTIONS + 1; // +1 for respondent details

export default function SurveyForm({ onSubmitSuccess }: SurveyFormProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [surveyData, setSurveyData] = useState<SurveyState>({
    userInfo: { name: '', designation: '', contactNumber: '' }
  });
  const [validationError, setValidationError] = useState<string>('');
  
  const { submitSurvey, isSubmitting, error: submitError } = useSurveySubmission();

  const updateSurveyData = (questionId: keyof SurveyState, data: any) => {
    setSurveyData(prev => ({ ...prev, [questionId]: data }));
    setValidationError('');
  };

  const validatePhoneNumber = (phone: string): boolean => {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phone !== '' && phoneRegex.test(phone);
  };

  const validateCurrentPage = (): boolean => {
    setValidationError('');
    
    switch (currentPage) {
      case 0: // Respondent Details
        if (!surveyData.userInfo?.name || surveyData.userInfo.name.trim() === '') {
          setValidationError('Please enter your name.');
          return false;
        }
        if (!surveyData.userInfo?.designation || surveyData.userInfo.designation.trim() === '') {
          setValidationError('Please enter your designation.');
          return false;
        }
        if (!surveyData.userInfo?.contactNumber || surveyData.userInfo.contactNumber.trim() === '') {
          setValidationError('Please enter your contact number.');
          return false;
        }
        if (!validatePhoneNumber(surveyData.userInfo.contactNumber)) {
          setValidationError('Please enter a valid contact number.');
          return false;
        }
        return true;
      case 1: // Q1
        if (!surveyData.q1 || (!surveyData.q1.manually && !surveyData.q1.semiAutomated && !surveyData.q1.fullyAutomated)) {
          setValidationError('Please select at least one option for how you conduct IHC tests.');
          return false;
        }
        return true;
      case 2: // Q2
        if (!surveyData.q2 || !surveyData.q2.year) {
          setValidationError('Please enter the year your lab was set up.');
          return false;
        }
        return true;
      case 3: // Q3
        if (!surveyData.q3 || !surveyData.q3.range) {
          setValidationError('Please select the number of unique primary antibodies.');
          return false;
        }
        return true;
      // Add more validation as needed
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateCurrentPage()) {
      setCurrentPage(prev => Math.min(prev + 1, TOTAL_PAGES - 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevious = () => {
    setCurrentPage(prev => Math.max(prev - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (!validateCurrentPage()) return;

    try {
      await submitSurvey(surveyData);
      onSubmitSuccess();
    } catch (err) {
      console.error('Submission error:', err);
    }
  };

  const renderQuestion = () => {
    switch (currentPage) {
      case 0:
        return <RespondentDetails value={surveyData.userInfo} onChange={(data) => updateSurveyData('userInfo', data)} />;
      case 1:
        return <Question1 value={surveyData.q1} onChange={(data) => updateSurveyData('q1', data)} />;
      case 2:
        return <Question2 value={surveyData.q2} onChange={(data) => updateSurveyData('q2', data)} />;
      case 3:
        return <Question3 value={surveyData.q3} onChange={(data) => updateSurveyData('q3', data)} />;
      case 4:
        return <Question4 value={surveyData.q4} onChange={(data) => updateSurveyData('q4', data)} />;
      case 5:
        return <Question5 value={surveyData.q5} valueFollowUp={surveyData.q5FollowUp} onChange={(data) => updateSurveyData('q5', data)} onChangeFollowUp={(data) => updateSurveyData('q5FollowUp', data)} />;
      case 6:
        return <Question6 value={surveyData.q6} onChange={(data) => updateSurveyData('q6', data)} selectedBrands={surveyData.q5} />;
      case 7:
        return <Question7 value={surveyData.q7} onChange={(data) => updateSurveyData('q7', data)} />;
      case 8:
        return <Question8 value={surveyData.q8} valueFollowUp={surveyData.q8FollowUp} onChange={(data) => updateSurveyData('q8', data)} onChangeFollowUp={(data) => updateSurveyData('q8FollowUp', data)} q1Data={surveyData.q1} />;
      case 9:
        return <Question9 value={surveyData.q9} onChange={(data) => updateSurveyData('q9', data)} />;
      case 10:
        return <Question10 value={surveyData.q10} onChange={(data) => updateSurveyData('q10', data)} />;
      case 11:
        return <Question11 value={surveyData.q11} onChange={(data) => updateSurveyData('q11', data)} />;
      case 12:
        return <Question12 value={surveyData.q12} onChange={(data) => updateSurveyData('q12', data)} />;
      case 13:
        return <Question13 value={surveyData.q13} onChange={(data) => updateSurveyData('q13', data)} />;
      case 14:
        return <Question14 value={surveyData.q14} onChange={(data) => updateSurveyData('q14', data)} instruments={surveyData.q8} />;
      case 15:
        return <Question15 value={surveyData.q15} onChange={(data) => updateSurveyData('q15', data)} />;
      case 16:
        return <Question16 value={surveyData.q16} onChange={(data) => updateSurveyData('q16', data)} />;
      case 17:
        return <Question17 value={surveyData.q17} onChange={(data) => updateSurveyData('q17', data)} />;
      case 18:
        return <Question18 value={surveyData.q18} onChange={(data) => updateSurveyData('q18', data)} />;
      case 19:
        return <Question19 value={surveyData.q19} onChange={(data) => updateSurveyData('q19', data)} />;
      case 20:
        return <Question20 value={surveyData.q20} onChange={(data) => updateSurveyData('q20', data)} />;
      case 21:
        return <Question21 value={surveyData.q21} onChange={(data) => updateSurveyData('q21', data)} />;
      case 22:
        return <Question22 value={surveyData.q22} onChange={(data) => updateSurveyData('q22', data)} />;
      case 23:
        return <Question23 value={surveyData.q23} onChange={(data) => updateSurveyData('q23', data)} />;
      default:
        return null;
    }
  };

  const isLastPage = currentPage === TOTAL_PAGES - 1;
  const questionNumber = currentPage === 0 ? 'Respondent Details' : `Question ${currentPage}`;

  return (
    <div className="space-y-6">
      <ProgressIndicator currentQuestion={currentPage} totalQuestions={TOTAL_PAGES} />

      <Card className="shadow-lg border-blue-100 dark:border-gray-700">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-800 dark:to-gray-700">
          <CardTitle className="text-blue-900 dark:text-blue-100">
            {currentPage === 0 ? 'Respondent Details' : `Question ${currentPage} of ${TOTAL_QUESTIONS}`}
          </CardTitle>
          <CardDescription className="text-blue-700 dark:text-blue-300">
            Please answer all required fields
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {renderQuestion()}

          {validationError && (
            <Alert variant="destructive" className="mt-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{validationError}</AlertDescription>
            </Alert>
          )}

          {submitError && (
            <Alert variant="destructive" className="mt-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{submitError}</AlertDescription>
            </Alert>
          )}

          <div className="flex justify-between mt-8 pt-6 border-t">
            <Button
              onClick={handlePrevious}
              disabled={currentPage === 0}
              variant="outline"
              className="gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            {!isLastPage ? (
              <Button onClick={handleNext} className="gap-2">
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={isSubmitting} className="gap-2">
                {isSubmitting ? 'Submitting...' : 'Submit Survey'}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
