import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Q9Response } from '../../types/survey';

interface Question9Props {
  value?: Q9Response;
  onChange: (value: Q9Response) => void;
}

const brands = [
  'Roche (Ventana)',
  'Dako',
  'Leica (BOND)',
  'Cell Marque (Midas)',
  'PathnSitu',
  'Biogenex (Xmatrx)',
  'BioSB (Tintostainer)',
  'Other'
];

export default function Question9({ value, onChange }: Question9Props) {
  const handleToggle = (brand: string, checked: boolean) => {
    const currentBrands = value?.brands || [];
    const newBrands = checked
      ? [...currentBrands, brand]
      : currentBrands.filter(b => b !== brand);
    
    onChange({ brands: newBrands, otherSpecify: value?.otherSpecify });
  };

  const showOtherField = value?.brands?.includes('Other');

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        If cost per test were not a constraint, which instrument brands would you default to?
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">Select all that apply</p>

      <div className="space-y-3">
        {brands.map((brand) => (
          <div key={brand} className="flex items-center space-x-3">
            <Checkbox
              id={`q9-${brand}`}
              checked={value?.brands?.includes(brand) || false}
              onCheckedChange={(checked) => handleToggle(brand, checked as boolean)}
            />
            <Label htmlFor={`q9-${brand}`} className="font-normal cursor-pointer">
              {brand}
            </Label>
          </div>
        ))}
      </div>

      {showOtherField && (
        <div className="mt-4">
          <Label htmlFor="q9-other-specify">Please specify other brands</Label>
          <Textarea
            id="q9-other-specify"
            value={value?.otherSpecify || ''}
            onChange={(e) => onChange({ brands: value?.brands || [], otherSpecify: e.target.value })}
            placeholder="Enter brand names..."
            className="mt-2"
            rows={3}
          />
        </div>
      )}
    </div>
  );
}
