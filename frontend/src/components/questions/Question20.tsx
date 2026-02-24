import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Q20Response } from '../../types/survey';

interface Question20Props {
  value?: Q20Response;
  onChange: (value: Q20Response) => void;
}

const options = [
  '1:1,000 or less',
  '1:1,000 – 1:500',
  '1:500 – 1:200',
  '1:200 – 1:100',
  '1:100 – 1:50',
  '1:50 – 1:10',
  '1:10 or more'
];

export default function Question20({ value, onChange }: Question20Props) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        For cases where primary antibody concentrate is used, what is the average dilution ratio 
        (antibody concentrate to antibody solution) used?
      </h3>

      <RadioGroup value={value?.dilutionRatio || ''} onValueChange={(val) => onChange({ dilutionRatio: val })}>
        <div className="space-y-3">
          {options.map((option) => (
            <div key={option} className="flex items-center space-x-3">
              <RadioGroupItem value={option} id={`q20-${option}`} />
              <Label htmlFor={`q20-${option}`} className="font-normal cursor-pointer">
                {option}
              </Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );
}
