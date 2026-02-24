import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Q15Response } from '../../types/survey';

interface Question15Props {
  value?: Q15Response;
  onChange: (value: Q15Response) => void;
}

const options = [
  '<400',
  '400-600',
  '600-800',
  '800-1000',
  '1000-1200',
  '1200-1400',
  '>1400'
];

export default function Question15({ value, onChange }: Question15Props) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        What is the "Total cost" (in INR) for processing one slide for Immunohistochemistry (IHC) procedure?
      </h3>

      <RadioGroup value={value?.costRange || ''} onValueChange={(val) => onChange({ costRange: val })}>
        <div className="space-y-3">
          {options.map((option) => (
            <div key={option} className="flex items-center space-x-3">
              <RadioGroupItem value={option} id={`q15-${option}`} />
              <Label htmlFor={`q15-${option}`} className="font-normal cursor-pointer">
                {option}
              </Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );
}
