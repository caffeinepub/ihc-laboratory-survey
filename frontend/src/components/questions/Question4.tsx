import PercentageDistribution from '../PercentageDistribution';
import { Q4Response } from '../../types/survey';

interface Question4Props {
  value?: Q4Response;
  onChange: (value: Q4Response) => void;
}

const fields = [
  { key: 'breastCancer', label: 'Breast cancer' },
  { key: 'cervicalOvarianUterine', label: 'Cervical / Ovarian / Uterine cancer' },
  { key: 'lipOralCavity', label: 'Lip / Oral cavity cancer' },
  { key: 'larynxNasopharynx', label: 'Larynx / Nasopharynx / Other pharynx cancer' },
  { key: 'prostateTesticular', label: 'Prostate / Testicular cancer' },
  { key: 'colonRectum', label: 'Colon / Rectum cancer' },
  { key: 'thyroid', label: 'Thyroid cancer' },
  { key: 'esophagealStomach', label: 'Esophageal / Stomach cancer' },
  { key: 'nonHodgkinLeukemia', label: 'Non-Hodgkin lymphoma / Leukemia' },
  { key: 'kidneyBladder', label: 'Kidney / Bladder cancer' },
  { key: 'lungTrachealBronchus', label: 'Lung / Tracheal / Bronchus cancer' },
  { key: 'liverGallbladderBiliary', label: 'Liver / Gallbladder / Biliary tract cancer' },
  { key: 'others', label: 'Others', hasOtherField: true }
];

export default function Question4({ value, onChange }: Question4Props) {
  const handleChange = (values: Record<string, number>) => {
    onChange({ ...value, ...values } as Q4Response);
  };

  const handleOtherChange = (text: string) => {
    onChange({ ...value, othersSpecify: text } as Q4Response);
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
        Approximately what percentage of your total IHC slide volume is accounted for by 
        each of the following cancer types currently?
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        Please ensure that the total across all cancer types sums to 100%.
      </p>

      <PercentageDistribution
        fields={fields}
        values={numericValues}
        onChange={handleChange}
        otherValue={value?.othersSpecify}
        onOtherChange={handleOtherChange}
      />
    </div>
  );
}
