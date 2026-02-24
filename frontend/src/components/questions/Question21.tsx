import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Q21Response } from '../../types/survey';

interface Question21Props {
  value?: Q21Response;
  onChange: (value: Q21Response) => void;
}

const options = [
  'More than 80%',
  '70 to 80%',
  '60 to 70%',
  '50 to 60%',
  'Less than 50%'
];

export default function Question21({ value, onChange }: Question21Props) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        What was your lab's gross profit margin % for FY24-25?
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 font-mono bg-gray-50 dark:bg-gray-800 p-3 rounded">
        Gross profit margin = (total revenue – total cost of primary antibody and other consumables) / (total revenue)
      </p>

      <RadioGroup value={value?.margin || ''} onValueChange={(val) => onChange({ margin: val })}>
        <div className="space-y-3">
          {options.map((option) => (
            <div key={option} className="flex items-center space-x-3">
              <RadioGroupItem value={option} id={`q21-${option}`} />
              <Label htmlFor={`q21-${option}`} className="font-normal cursor-pointer">
                {option}
              </Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );
}
