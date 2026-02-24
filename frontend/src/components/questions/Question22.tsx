import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Q22Response } from '../../types/survey';

interface Question22Props {
  value?: Q22Response;
  onChange: (value: Q22Response) => void;
}

const options = [
  'More than 40%',
  '30 to 40%',
  '20 to 30%',
  '10 to 20%',
  'Less than 10%'
];

export default function Question22({ value, onChange }: Question22Props) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        What was your lab's operating profit margin % for FY24-25?
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 font-mono bg-gray-50 dark:bg-gray-800 p-3 rounded">
        Operating profit margin = (total revenue – total cost of primary antibody and other consumables – 
        employee costs – admin costs – rent – utilities – other operating expenses) / (total revenue)
      </p>

      <RadioGroup value={value?.margin || ''} onValueChange={(val) => onChange({ margin: val })}>
        <div className="space-y-3">
          {options.map((option) => (
            <div key={option} className="flex items-center space-x-3">
              <RadioGroupItem value={option} id={`q22-${option}`} />
              <Label htmlFor={`q22-${option}`} className="font-normal cursor-pointer">
                {option}
              </Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );
}
