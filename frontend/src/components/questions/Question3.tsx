import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Q3Response } from '../../types/survey';

interface Question3Props {
  value?: Q3Response;
  onChange: (value: Q3Response) => void;
}

const options = [
  { value: '<30', label: '<30' },
  { value: '30-50', label: '30 – 50' },
  { value: '50-80', label: '50 – 80' },
  { value: '80-150', label: '80 – 150' },
  { value: '150-300', label: '150 – 300' },
  { value: '>300', label: '>300' }
];

export default function Question3({ value, onChange }: Question3Props) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        Which of the following best describes the number of unique primary antibodies 
        (i.e., different biomarker targets, irrespective of the brand, supplier or clone) 
        that you currently use at your lab for IHC (Immunohistochemistry)?
      </h3>

      <RadioGroup value={value?.range || ''} onValueChange={(val) => onChange({ range: val })}>
        <div className="space-y-3">
          {options.map((option) => (
            <div key={option.value} className="flex items-center space-x-3">
              <RadioGroupItem value={option.value} id={`q3-${option.value}`} />
              <Label htmlFor={`q3-${option.value}`} className="font-normal cursor-pointer">
                {option.label}
              </Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );
}
