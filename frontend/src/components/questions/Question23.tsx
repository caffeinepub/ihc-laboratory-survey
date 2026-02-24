import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Q23Response } from '../../types/survey';

interface Question23Props {
  value?: Q23Response;
  onChange: (value: Q23Response) => void;
}

const options = [
  'More than 10%',
  '5 to 10%',
  '0 to 5%',
  '-5 to 0%',
  '-5 to -10%',
  'Less than -10%'
];

export default function Question23({ value, onChange }: Question23Props) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        How do you expect the financial incentive (as % of referral lab revenues) offered to referring 
        hospitals/physicians to change in the next 5 years?
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        For example, if financial incentive currently is 20% and financial incentive in next 5 years is 
        expected to be 30% then the expected change in financial incentive is 30% minus 20%, which is equal to 10%
      </p>

      <RadioGroup value={value?.change || ''} onValueChange={(val) => onChange({ change: val })}>
        <div className="space-y-3">
          {options.map((option) => (
            <div key={option} className="flex items-center space-x-3">
              <RadioGroupItem value={option} id={`q23-${option}`} />
              <Label htmlFor={`q23-${option}`} className="font-normal cursor-pointer">
                {option}
              </Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );
}
