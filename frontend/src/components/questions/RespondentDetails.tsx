import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { UserInfo } from '../../types/survey';

interface RespondentDetailsProps {
  value?: UserInfo;
  onChange: (data: UserInfo) => void;
}

export default function RespondentDetails({ value, onChange }: RespondentDetailsProps) {
  const handleChange = (field: keyof UserInfo, fieldValue: string) => {
    onChange({
      name: value?.name || '',
      designation: value?.designation || '',
      contactNumber: value?.contactNumber || '',
      [field]: fieldValue
    });
  };

  const validatePhoneNumber = (phone: string): boolean => {
    // Basic phone validation - allows digits, spaces, hyphens, parentheses, and plus sign
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phone === '' || phoneRegex.test(phone);
  };

  const isPhoneValid = validatePhoneNumber(value?.contactNumber || '');

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Respondent Information
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Please provide your contact details before proceeding with the survey.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-gray-700 dark:text-gray-300">
            Name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="Enter your full name"
            value={value?.name || ''}
            onChange={(e) => handleChange('name', e.target.value)}
            className="w-full"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="designation" className="text-gray-700 dark:text-gray-300">
            Designation <span className="text-red-500">*</span>
          </Label>
          <Input
            id="designation"
            type="text"
            placeholder="Enter your designation/title"
            value={value?.designation || ''}
            onChange={(e) => handleChange('designation', e.target.value)}
            className="w-full"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contactNumber" className="text-gray-700 dark:text-gray-300">
            Contact Number <span className="text-red-500">*</span>
          </Label>
          <Input
            id="contactNumber"
            type="tel"
            placeholder="Enter your contact number"
            value={value?.contactNumber || ''}
            onChange={(e) => handleChange('contactNumber', e.target.value)}
            className={`w-full ${!isPhoneValid ? 'border-red-500' : ''}`}
            required
          />
          {!isPhoneValid && (
            <p className="text-sm text-red-500">
              Please enter a valid phone number
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
