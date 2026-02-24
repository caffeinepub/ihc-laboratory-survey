import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Q8Response, Q8FollowUpResponse, Q1Response } from '../../types/survey';

interface Question8Props {
  value?: Q8Response;
  valueFollowUp?: Q8FollowUpResponse;
  onChange: (value: Q8Response) => void;
  onChangeFollowUp: (value: Q8FollowUpResponse) => void;
  q1Data?: Q1Response;
}

const instrumentBrands = [
  'Roche (Ventana) (20 slide)',
  'Roche (Ventana) (30 slide)',
  'Dako',
  'Leica (BOND)',
  'Cell Marque (Midas)',
  'PathnSitu',
  'Biogenex (Xmatrx)',
  'BioSB (Tintostainer)',
  'Other'
];

export default function Question8({ value, valueFollowUp, onChange, onChangeFollowUp, q1Data }: Question8Props) {
  const showQuestion = q1Data?.semiAutomated || q1Data?.fullyAutomated;

  if (!showQuestion) {
    return (
      <div className="text-gray-600 dark:text-gray-400 italic">
        This question is only shown if you selected semi-automated or fully automated in Question 1.
      </div>
    );
  }

  const handleCountChange = (brand: string, count: string) => {
    const numCount = parseInt(count) || 0;
    const currentInstruments = value?.instruments || [];
    const existingIndex = currentInstruments.findIndex(i => i.brand === brand);

    let newInstruments;
    if (numCount > 0) {
      if (existingIndex >= 0) {
        newInstruments = [...currentInstruments];
        newInstruments[existingIndex] = { brand, count: numCount };
      } else {
        newInstruments = [...currentInstruments, { brand, count: numCount }];
      }
    } else {
      newInstruments = currentInstruments.filter(i => i.brand !== brand);
    }

    onChange({ ...value, instruments: newInstruments });
  };

  const getCount = (brand: string): number => {
    return value?.instruments?.find(i => i.brand === brand)?.count || 0;
  };

  const hasInstruments = value?.instruments && value.instruments.length > 0;

  const handleFollowUpChange = (brand: string, field: string, val: string) => {
    const currentFollowUp = valueFollowUp?.[brand] || {
      instrumentType: '',
      runsPerDay: '',
      slidesPerRun: '',
      runTimePerCycle: ''
    };
    
    onChangeFollowUp({
      ...valueFollowUp,
      [brand]: {
        ...currentFollowUp,
        [field]: val
      }
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          How many machines are currently in use for Immunohistochemistry (IHC) for the following brands?
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Enter the number of machines for each brand (enter 0 if none)
        </p>
      </div>

      <div className="space-y-4">
        {instrumentBrands.map((brand) => (
          <div key={brand} className="flex items-center gap-4">
            <Label htmlFor={`q8-${brand}`} className="min-w-[250px]">
              {brand}
            </Label>
            <Input
              id={`q8-${brand}`}
              type="number"
              min="0"
              value={getCount(brand) || ''}
              onChange={(e) => handleCountChange(brand, e.target.value)}
              className="max-w-[120px]"
              placeholder="0"
            />
          </div>
        ))}
      </div>

      {hasInstruments && (
        <>
          <Separator className="my-6" />
          
          <div className="space-y-6 pl-4 border-l-4 border-blue-200 dark:border-blue-800">
            {value.instruments.map((instrument) => (
              <div key={instrument.brand} className="space-y-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                  {instrument.brand} ({instrument.count} machine{instrument.count > 1 ? 's' : ''})
                </h4>

                <div className="space-y-4">
                  <div>
                    <Label className="mb-2 block">What is the type of instrument used?</Label>
                    <RadioGroup
                      value={valueFollowUp?.[instrument.brand]?.instrumentType || ''}
                      onValueChange={(val) => handleFollowUpChange(instrument.brand, 'instrumentType', val)}
                    >
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value="partial" id={`${instrument.brand}-partial`} />
                        <Label htmlFor={`${instrument.brand}-partial`} className="font-normal cursor-pointer">
                          Partially Automated
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value="full" id={`${instrument.brand}-full`} />
                        <Label htmlFor={`${instrument.brand}-full`} className="font-normal cursor-pointer">
                          Fully Automated
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <Label className="mb-2 block">How many runs per day?</Label>
                    <RadioGroup
                      value={valueFollowUp?.[instrument.brand]?.runsPerDay || ''}
                      onValueChange={(val) => handleFollowUpChange(instrument.brand, 'runsPerDay', val)}
                    >
                      {['1 run per day', '2 runs per day', '3 runs per day', '> 3 runs per day'].map((option) => (
                        <div key={option} className="flex items-center space-x-3">
                          <RadioGroupItem value={option} id={`${instrument.brand}-${option}`} />
                          <Label htmlFor={`${instrument.brand}-${option}`} className="font-normal cursor-pointer">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  <div>
                    <Label className="mb-2 block">How many slides can your instrument process at a time?</Label>
                    <RadioGroup
                      value={valueFollowUp?.[instrument.brand]?.slidesPerRun || ''}
                      onValueChange={(val) => handleFollowUpChange(instrument.brand, 'slidesPerRun', val)}
                    >
                      {['<20 slides per instrument', '20 slides per instrument', '30 slides per instrument', 'Others'].map((option) => (
                        <div key={option} className="flex items-center space-x-3">
                          <RadioGroupItem value={option} id={`${instrument.brand}-slides-${option}`} />
                          <Label htmlFor={`${instrument.brand}-slides-${option}`} className="font-normal cursor-pointer">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  <div>
                    <Label className="mb-2 block">What is the run time per cycle?</Label>
                    <RadioGroup
                      value={valueFollowUp?.[instrument.brand]?.runTimePerCycle || ''}
                      onValueChange={(val) => handleFollowUpChange(instrument.brand, 'runTimePerCycle', val)}
                    >
                      {['<2 hour', '2 – 3 hours', '3 – 4 hours', '4 – 5 hours', '>5 hours'].map((option) => (
                        <div key={option} className="flex items-center space-x-3">
                          <RadioGroupItem value={option} id={`${instrument.brand}-time-${option}`} />
                          <Label htmlFor={`${instrument.brand}-time-${option}`} className="font-normal cursor-pointer">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
