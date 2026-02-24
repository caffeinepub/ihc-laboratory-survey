import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Q19Response } from '../../types/survey';

interface Question19Props {
  value?: Q19Response;
  onChange: (value: Q19Response) => void;
}

export default function Question19({ value, onChange }: Question19Props) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        Would you use the dilution ratio as per your own calculation or IFU (instructions for use/ Company recommendation)?
      </h3>

      <RadioGroup value={value?.method || ''} onValueChange={(val) => onChange({ method: val })}>
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <RadioGroupItem value="own" id="q19-own" />
            <Label htmlFor="q19-own" className="font-normal cursor-pointer">
              Own Calculations
            </Label>
          </div>
          <div className="flex items-center space-x-3">
            <RadioGroupItem value="ifu" id="q19-ifu" />
            <Label htmlFor="q19-ifu" className="font-normal cursor-pointer">
              IFU (instructions for use) (Guideline given by the company on the dilution ratio)
            </Label>
          </div>
        </div>
      </RadioGroup>
    </div>
  );
}
