import PercentageDistribution from '../PercentageDistribution';
import { Q6Response, Q5Response } from '../../types/survey';

interface Question6Props {
  value?: Q6Response;
  onChange: (value: Q6Response) => void;
  selectedBrands?: Q5Response;
}

const antibodyFields = [
  { key: 'er', label: 'ER' },
  { key: 'pr', label: 'PR' },
  { key: 'her2', label: 'HER-2' },
  { key: 'ki67', label: 'Ki-67' },
  { key: 'p63', label: 'P63' },
  { key: 'cytokeratin56', label: 'Cytokeratin 5/6' },
  { key: 'napsinA', label: 'Napsin A' },
  { key: 'p40', label: 'P40' },
  { key: 'ttf1', label: 'TTF-1' },
  { key: 'alk', label: 'ALK' },
  { key: 'pdl1', label: 'PDL-1' },
  { key: 'cytokeratin7', label: 'Cytokeratin 7' },
  { key: 'cytokeratin20', label: 'Cytokeratin 20' },
  { key: 'psap', label: 'PSAP' },
  { key: 'cd3', label: 'CD3' },
  { key: 'cd5', label: 'CD5' },
  { key: 'cd10', label: 'CD10' },
  { key: 'cd20', label: 'CD20' },
  { key: 'pax5', label: 'PAX5' },
  { key: 'panCK', label: 'PanCK' },
  { key: 'others', label: 'Others', hasOtherField: true }
];

export default function Question6({ value, onChange }: Question6Props) {
  const handleOtherChange = (text: string) => {
    onChange({ ...value, othersSpecify: text } as Q6Response);
  };

  const handleChange = (values: Record<string, number>) => {
    onChange({ ...value, ...values } as Q6Response);
  };

  // Convert to Record<string, number> by filtering out non-numeric values
  const numericValues: Record<string, number> = {};
  if (value) {
    Object.entries(value).forEach(([key, val]) => {
      if (typeof val === 'number') {
        numericValues[key] = val;
      }
    });
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        What is the % distribution of volumes of slides that go for IHC test done at the lab 
        by primary antibody currently?
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        Please ensure the total sums to 100% for each antibody.
      </p>

      <PercentageDistribution
        fields={antibodyFields}
        values={numericValues}
        onChange={handleChange}
        otherValue={value?.othersSpecify}
        onOtherChange={handleOtherChange}
      />
    </div>
  );
}
