import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Q18Response } from '../../types/survey';

interface Question18Props {
  value?: Q18Response;
  onChange: (value: Q18Response) => void;
}

const options = [
  '<1 µL',
  '1 – 10 µL',
  '10 – 50 µL',
  '50 – 100 µL',
  '100 – 200 µL',
  '200 – 500 µL',
  '>500 µL'
];

export default function Question18({ value, onChange }: Question18Props) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        For cases where concentrate antibody is used, what is the average quantity of the 
        concentrate primary antibody solution used per IHC (Immunohistochemistry) slide?
      </h3>

      <RadioGroup value={value?.quantity || ''} onValueChange={(val) => onChange({ quantity: val })}>
        <div className="space-y-3">
          {options.map((option) => (
            <div key={option} className="flex items-center space-x-3">
              <RadioGroupItem value={option} id={`q18-${option}`} />
              <Label htmlFor={`q18-${option}`} className="font-normal cursor-pointer">
                {option}
              </Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );
}
