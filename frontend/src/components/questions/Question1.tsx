import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Q1Response } from '../../types/survey';

interface Question1Props {
  value?: Q1Response;
  onChange: (value: Q1Response) => void;
}

export default function Question1({ value, onChange }: Question1Props) {
  const handleChange = (field: keyof Q1Response, checked: boolean) => {
    onChange({
      manually: value?.manually || false,
      semiAutomated: value?.semiAutomated || false,
      fullyAutomated: value?.fullyAutomated || false,
      [field]: checked
    });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        How do you conduct IHC tests at your lab?
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">Select all that apply</p>

      <div className="space-y-4">
        <div className="flex items-start space-x-3">
          <Checkbox
            id="manually"
            checked={value?.manually || false}
            onCheckedChange={(checked) => handleChange('manually', checked as boolean)}
          />
          <Label htmlFor="manually" className="font-normal cursor-pointer leading-relaxed">
            Manually
          </Label>
        </div>

        <div className="flex items-start space-x-3">
          <Checkbox
            id="semiAutomated"
            checked={value?.semiAutomated || false}
            onCheckedChange={(checked) => handleChange('semiAutomated', checked as boolean)}
          />
          <Label htmlFor="semiAutomated" className="font-normal cursor-pointer leading-relaxed">
            Using semi-automated instrument(s) (requiring manual handling for steps such as washing, 
            reagent application, slide loading, etc., eg. Dako Autostainer Link 48)
          </Label>
        </div>

        <div className="flex items-start space-x-3">
          <Checkbox
            id="fullyAutomated"
            checked={value?.fullyAutomated || false}
            onCheckedChange={(checked) => handleChange('fullyAutomated', checked as boolean)}
          />
          <Label htmlFor="fullyAutomated" className="font-normal cursor-pointer leading-relaxed">
            Using fully automated instrument(s) (requiring minimal to no human intervention for all 
            IHC steps, eg. Leica BOND, Roche ULTRA)
          </Label>
        </div>
      </div>
    </div>
  );
}
