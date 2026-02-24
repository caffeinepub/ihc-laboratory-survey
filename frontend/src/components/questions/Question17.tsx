import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Q17Response } from '../../types/survey';

interface Question17Props {
  value?: Q17Response;
  onChange: (value: Q17Response) => void;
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

export default function Question17({ value, onChange }: Question17Props) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        For cases where Ready-to-use antibody is used, what is the average quantity of the 
        Ready-to-use primary antibody solution used per IHC (Immunohistochemistry) slide?
      </h3>

      <RadioGroup value={value?.quantity || ''} onValueChange={(val) => onChange({ quantity: val })}>
        <div className="space-y-3">
          {options.map((option) => (
            <div key={option} className="flex items-center space-x-3">
              <RadioGroupItem value={option} id={`q17-${option}`} />
              <Label htmlFor={`q17-${option}`} className="font-normal cursor-pointer">
                {option}
              </Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );
}
