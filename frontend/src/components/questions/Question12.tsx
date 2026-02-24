import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Q12Response } from '../../types/survey';

interface Question12Props {
  value?: Q12Response;
  onChange: (value: Q12Response) => void;
}

const options = [
  'Less than INR 1,000',
  'INR 1000-2,000',
  'INR 2000-3000',
  'INR 3000-4000',
  'INR 4000-5000',
  'More than INR 5,000'
];

export default function Question12({ value, onChange }: Question12Props) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        What is the price charged to patients for histopathology test (H&E) in Indian Rupees currently?
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        Include Fixation & Grossing, Tissue processing, Embedding, Sectioning, and Routine Staining & coverslipping 
        (does not include sample collection cost and Immunohistochemistry (IHC))
      </p>

      <RadioGroup value={value?.priceRange || ''} onValueChange={(val) => onChange({ priceRange: val })}>
        <div className="space-y-3">
          {options.map((option) => (
            <div key={option} className="flex items-center space-x-3">
              <RadioGroupItem value={option} id={`q12-${option}`} />
              <Label htmlFor={`q12-${option}`} className="font-normal cursor-pointer">
                {option}
              </Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );
}
