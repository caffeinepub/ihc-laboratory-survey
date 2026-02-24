import PercentageDistribution from '../PercentageDistribution';
import { Q5Response, Q5FollowUpResponse, BrandDistribution } from '../../types/survey';
import { Separator } from '@/components/ui/separator';

interface Question5Props {
  value?: Q5Response;
  valueFollowUp?: Q5FollowUpResponse;
  onChange: (value: Q5Response) => void;
  onChangeFollowUp: (value: Q5FollowUpResponse) => void;
}

const brandFields = [
  { key: 'roche', label: 'Roche' },
  { key: 'dako', label: 'Dako' },
  { key: 'leica', label: 'Leica (Novocastra)' },
  { key: 'cellMarque', label: 'Cell Marque' },
  { key: 'pathnSitu', label: 'PathnSitu' },
  { key: 'biogenex', label: 'Biogenex' },
  { key: 'bioSB', label: 'BioSB' },
  { key: 'other', label: 'Other', hasOtherField: true }
];

// Helper to convert to numeric-only record
const toNumericRecord = (obj?: BrandDistribution | Q5Response): Record<string, number> => {
  const result: Record<string, number> = {};
  if (obj) {
    Object.entries(obj).forEach(([key, val]) => {
      if (typeof val === 'number') {
        result[key] = val;
      }
    });
  }
  return result;
};

export default function Question5({ value, valueFollowUp, onChange, onChangeFollowUp }: Question5Props) {
  const hasSelectedBrands = value && Object.entries(value).some(([key, v]) => 
    typeof v === 'number' && v > 0
  );

  const handleFollowUpChange = (key: keyof Q5FollowUpResponse, values: Record<string, number>) => {
    onChangeFollowUp({
      ...valueFollowUp,
      [key]: values as BrandDistribution
    });
  };

  const handleMainChange = (values: Record<string, number>) => {
    onChange({ ...value, ...values } as Q5Response);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          What is the current % distribution of total slides that are tested for 
          Immunohistochemistry (IHC) by the primary antibody brand(s)?
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Please ensure the total sums to 100%.
        </p>
      </div>

      <PercentageDistribution
        fields={brandFields}
        values={toNumericRecord(value)}
        onChange={handleMainChange}
        otherValue={value?.otherSpecify}
        onOtherChange={(text) => onChange({ ...value, otherSpecify: text } as Q5Response)}
      />

      {hasSelectedBrands && (
        <>
          <Separator className="my-6" />
          
          <div className="space-y-6 pl-4 border-l-4 border-blue-200 dark:border-blue-800">
            <PercentageDistribution
              title="What is the % distribution of total slides that are tested for Companion Diagnostics (CDx) by the primary antibody brand(s)?"
              fields={brandFields}
              values={toNumericRecord(valueFollowUp?.cdxDistribution)}
              onChange={(vals) => handleFollowUpChange('cdxDistribution', vals)}
            />

            <PercentageDistribution
              title='What is the % distribution for "Breast cancer test"?'
              fields={brandFields}
              values={toNumericRecord(valueFollowUp?.breastCancerDistribution)}
              onChange={(vals) => handleFollowUpChange('breastCancerDistribution', vals)}
            />

            <PercentageDistribution
              title='What is the % distribution for "Head and Neck cancer test (Mouth, Oral)"?'
              fields={brandFields}
              values={toNumericRecord(valueFollowUp?.headNeckDistribution)}
              onChange={(vals) => handleFollowUpChange('headNeckDistribution', vals)}
            />

            <PercentageDistribution
              title='What is the % distribution for "Cervical / Ovarian / Uterine cancer test"?'
              fields={brandFields}
              values={toNumericRecord(valueFollowUp?.cervicalOvarianUterineDistribution)}
              onChange={(vals) => handleFollowUpChange('cervicalOvarianUterineDistribution', vals)}
            />

            <PercentageDistribution
              title='What is the % distribution for "GI Cancer Test (Esophagus, Colorectum, stomach, gall bladder and pancreas)"?'
              fields={brandFields}
              values={toNumericRecord(valueFollowUp?.giCancerDistribution)}
              onChange={(vals) => handleFollowUpChange('giCancerDistribution', vals)}
            />

            <PercentageDistribution
              title='What is the % distribution for "Lung Cancer test"?'
              fields={brandFields}
              values={toNumericRecord(valueFollowUp?.lungCancerDistribution)}
              onChange={(vals) => handleFollowUpChange('lungCancerDistribution', vals)}
            />
          </div>
        </>
      )}
    </div>
  );
}
