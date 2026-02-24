import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

interface PercentageField {
  key: string;
  label: string;
  hasOtherField?: boolean;
}

interface PercentageDistributionProps {
  fields: PercentageField[];
  values: Record<string, number>;
  onChange: (values: Record<string, number>) => void;
  otherValue?: string;
  onOtherChange?: (value: string) => void;
  title?: string;
}

export default function PercentageDistribution({
  fields,
  values,
  onChange,
  otherValue,
  onOtherChange,
  title
}: PercentageDistributionProps) {
  const total = Object.values(values).reduce((sum, val) => sum + (Number(val) || 0), 0);
  const isValid = Math.abs(total - 100) < 0.01;

  const handleChange = (key: string, value: string) => {
    const numValue = value === '' ? 0 : parseFloat(value);
    onChange({ ...values, [key]: isNaN(numValue) ? 0 : numValue });
  };

  return (
    <div className="space-y-4">
      {title && <h3 className="font-medium text-gray-900 dark:text-gray-100">{title}</h3>}
      
      <div className="grid gap-4">
        {fields.map((field) => (
          <div key={field.key} className="space-y-2">
            <div className="flex items-center gap-4">
              <Label htmlFor={field.key} className="min-w-[250px] text-sm">
                {field.label}
              </Label>
              <div className="flex items-center gap-2 flex-1">
                <Input
                  id={field.key}
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={values[field.key] || ''}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  className="max-w-[120px]"
                  placeholder="0"
                />
                <span className="text-sm text-gray-600 dark:text-gray-400">%</span>
              </div>
            </div>
            {field.hasOtherField && values[field.key] > 0 && onOtherChange && (
              <Textarea
                placeholder="Please specify..."
                value={otherValue || ''}
                onChange={(e) => onOtherChange(e.target.value)}
                className="ml-[266px]"
                rows={2}
              />
            )}
          </div>
        ))}
      </div>

      <div className="pt-4 border-t">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-gray-900 dark:text-gray-100">Total:</span>
          <span className={`font-bold text-lg ${isValid ? 'text-green-600' : 'text-red-600'}`}>
            {total.toFixed(1)}%
          </span>
        </div>
      </div>

      {isValid ? (
        <Alert className="bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800">
          <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
          <AlertDescription className="text-green-800 dark:text-green-200">
            Perfect! The total equals 100%.
          </AlertDescription>
        </Alert>
      ) : (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            The total must equal 100%. Current total: {total.toFixed(1)}%
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
