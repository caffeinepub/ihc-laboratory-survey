import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Q2Response } from '../../types/survey';

interface Question2Props {
  value?: Q2Response;
  onChange: (value: Q2Response) => void;
}

export default function Question2({ value, onChange }: Question2Props) {
  const handleChange = (year: string) => {
    const numYear = parseInt(year);
    if (!isNaN(numYear) && numYear >= 1900 && numYear <= new Date().getFullYear()) {
      onChange({ year: numYear });
    } else if (year === '') {
      onChange({ year: 0 });
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        In which year was histopathology and Immunohistochemistry (IHC) lab set up?
      </h3>

      <div className="max-w-xs">
        <Label htmlFor="year">Year</Label>
        <Input
          id="year"
          type="number"
          min="1900"
          max={new Date().getFullYear()}
          value={value?.year || ''}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="e.g., 2010"
          className="mt-2"
        />
      </div>
    </div>
  );
}
