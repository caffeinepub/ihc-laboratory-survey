import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Q13Response } from '../../types/survey';

interface Question13Props {
  value?: Q13Response;
  onChange: (value: Q13Response) => void;
}

const options = [
  'Less than INR 1,000',
  'INR 1,000 – INR 2,500',
  'INR 2,500– INR 4,000',
  'INR 4,000 – INR 6,000',
  'INR 6,000 – INR 10,000',
  'More than INR 10,000'
];

export default function Question13({ value, onChange }: Question13Props) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        What is the price charged to patients for IHC (Immunohistochemistry) test per slide in Indian Rupees currently?
      </h3>

      <RadioGroup value={value?.priceRange || ''} onValueChange={(val) => onChange({ priceRange: val })}>
        <div className="space-y-3">
          {options.map((option) => (
            <div key={option} className="flex items-center space-x-3">
              <RadioGroupItem value={option} id={`q13-${option}`} />
              <Label htmlFor={`q13-${option}`} className="font-normal cursor-pointer">
                {option}
              </Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );
}
