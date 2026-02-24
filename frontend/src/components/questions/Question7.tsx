import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Q7Response } from '../../types/survey';

interface Question7Props {
  value?: Q7Response;
  onChange: (value: Q7Response) => void;
}

const vendors = [
  'Roche',
  'Dako',
  'Leica (Novocastra)',
  'Cell Marque',
  'PathnSitu',
  'Biogenex',
  'BioSB',
  'Other'
];

export default function Question7({ value, onChange }: Question7Props) {
  const handleToggle = (vendor: string, checked: boolean) => {
    const currentVendors = value?.vendors || [];
    const newVendors = checked
      ? [...currentVendors, vendor]
      : currentVendors.filter(v => v !== vendor);
    
    onChange({ vendors: newVendors, otherSpecify: value?.otherSpecify });
  };

  const showOtherField = value?.vendors?.includes('Other');

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        Which other Immunohistochemistry (IHC) primary antibody vendors were evaluated 
        prior to making your decision to select them?
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">Select all that apply</p>

      <div className="space-y-3">
        {vendors.map((vendor) => (
          <div key={vendor} className="flex items-center space-x-3">
            <Checkbox
              id={`q7-${vendor}`}
              checked={value?.vendors?.includes(vendor) || false}
              onCheckedChange={(checked) => handleToggle(vendor, checked as boolean)}
            />
            <Label htmlFor={`q7-${vendor}`} className="font-normal cursor-pointer">
              {vendor}
            </Label>
          </div>
        ))}
      </div>

      {showOtherField && (
        <div className="mt-4">
          <Label htmlFor="q7-other-specify">Please specify other vendors</Label>
          <Textarea
            id="q7-other-specify"
            value={value?.otherSpecify || ''}
            onChange={(e) => onChange({ vendors: value?.vendors || [], otherSpecify: e.target.value })}
            placeholder="Enter vendor names..."
            className="mt-2"
            rows={3}
          />
        </div>
      )}
    </div>
  );
}
