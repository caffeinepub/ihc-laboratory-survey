import PercentageDistribution from '../PercentageDistribution';
import { Q16Response } from '../../types/survey';

interface Question16Props {
  value?: Q16Response;
  onChange: (value: Q16Response) => void;
}

const fields = [
  { key: 'primaryAntibodyCost', label: 'Primary Antibody cost' },
  { key: 'detectionKitCost', label: 'Detection kit cost (secondary antibody, buffers, enzymes, polymers, etc.)' },
  { key: 'ancillariesCost', label: 'Ancillaries cost (distill water, microtome blade, gloves, etc.)' }
];

export default function Question16({ value, onChange }: Question16Props) {
  const handleChange = (values: Record<string, number>) => {
    onChange(values as Q16Response);
  };

  // Convert to Record<string, number>
  const numericValues: Record<string, number> = value ? { ...value } : {};

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        What is the approximate percentage breakup of the total cost incurred to process one slide 
        for Immunohistochemistry (IHC)?
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        Please ensure the total sums to 100%.
      </p>

      <PercentageDistribution
        fields={fields}
        values={numericValues}
        onChange={handleChange}
      />
    </div>
  );
}
