import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Info } from 'lucide-react';
import { Q10Response } from '../../types/survey';

interface Question10Props {
  value?: Q10Response;
  onChange: (value: Q10Response) => void;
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

const MAX_SELECTIONS = 3;

export default function Question10({ value, onChange }: Question10Props) {
  const selectedCount = value?.brands?.length || 0;
  const isMaxReached = selectedCount >= MAX_SELECTIONS;

  const handleToggle = (brand: string, checked: boolean) => {
    const currentBrands = value?.brands || [];
    
    if (checked && isMaxReached) {
      return; // Don't allow more selections
    }

    const newBrands = checked
      ? [...currentBrands, brand]
      : currentBrands.filter(b => b !== brand);
    
    onChange({ brands: newBrands, otherSpecify: value?.otherSpecify });
  };

  const showOtherField = value?.brands?.includes('Other');

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        Which brands offering Immunohistochemistry (IHC) equipment do you consider as premium brands?
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        By "premium brands," we mean high-quality equipment brands for which you would be willing to pay a higher price.
      </p>

      <Alert className="bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800">
        <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        <AlertDescription className="text-blue-800 dark:text-blue-200">
          Please select up to {MAX_SELECTIONS} brands. ({selectedCount} of {MAX_SELECTIONS} selected)
        </AlertDescription>
      </Alert>

      <div className="space-y-3">
        {brands.map((brand) => {
          const isSelected = value?.brands?.includes(brand) || false;
          const isDisabled = !isSelected && isMaxReached;

          return (
            <div key={brand} className="flex items-center space-x-3">
              <Checkbox
                id={`q10-${brand}`}
                checked={isSelected}
                onCheckedChange={(checked) => handleToggle(brand, checked as boolean)}
                disabled={isDisabled}
              />
              <Label 
                htmlFor={`q10-${brand}`} 
                className={`font-normal ${isDisabled ? 'text-gray-400 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                {brand}
              </Label>
            </div>
          );
        })}
      </div>

      {showOtherField && (
        <div className="mt-4">
          <Label htmlFor="q10-other-specify">Please specify other brands</Label>
          <Textarea
            id="q10-other-specify"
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
