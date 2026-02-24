import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Q14Response, Q8Response } from '../../types/survey';

interface Question14Props {
  value?: Q14Response;
  onChange: (value: Q14Response) => void;
  instruments?: Q8Response;
}

const antibodies = [
  'ER', 'PR', 'HER-2', 'Ki-67', 'P63', 'Cytokeratin 5/6', 'Napsin A', 'P40', 
  'TTF-1', 'ALK', 'PDL-1', 'Cytokeratin 7', 'Cytokeratin 20', 'PSAP', 
  'CD3', 'CD5', 'CD10', 'CD20', 'PAX5', 'PanCK', 'Others'
];

export default function Question14({ value, onChange, instruments }: Question14Props) {
  const hasInstruments = instruments?.instruments && instruments.instruments.length > 0;

  if (!hasInstruments) {
    return (
      <div className="text-gray-600 dark:text-gray-400 italic">
        This question is only shown if you have selected instruments in Question 8.
      </div>
    );
  }

  const isRentalModel = value?.model === 'rental';
  const showPrimaryAntibodyQuestions = 
    isRentalModel && 
    (value?.consumablesCovered === 'primary' || value?.consumablesCovered === 'both');

  const handleAntibodyToggle = (antibody: string, checked: boolean) => {
    const current = value?.keyAntibodies || [];
    const updated = checked
      ? [...current, antibody]
      : current.filter(a => a !== antibody);
    onChange({ 
      model: value?.model || '',
      ...value,
      keyAntibodies: updated 
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Is your IHC instrument on a reagent-rental model or upfront capex?
        </h3>
        
        <RadioGroup value={value?.model || ''} onValueChange={(val) => onChange({ ...value, model: val })}>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <RadioGroupItem value="rental" id="q14-rental" />
              <Label htmlFor="q14-rental" className="font-normal cursor-pointer leading-relaxed">
                Reagent Rental Model (Business arrangement where diagnostic companies provide instrument 
                for free / low cost, in exchange for a long-term contract to purchase an agreed upon 
                quantity of reagents and consumables from them)
              </Label>
            </div>
            <div className="flex items-start space-x-3">
              <RadioGroupItem value="capex" id="q14-capex" />
              <Label htmlFor="q14-capex" className="font-normal cursor-pointer leading-relaxed">
                Upfront Capex Model (Business arrangement where complete cost of instrument is paid upfront)
              </Label>
            </div>
          </div>
        </RadioGroup>
      </div>

      {isRentalModel && (
        <>
          <Separator />
          <div className="space-y-6 pl-4 border-l-4 border-blue-200 dark:border-blue-800">
            <div>
              <Label className="mb-2 block font-semibold">Who has provided the rental reagent model?</Label>
              <RadioGroup 
                value={value?.rentalProvider || ''} 
                onValueChange={(val) => onChange({ ...value, model: value?.model || '', rentalProvider: val })}
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="oem" id="q14-oem" />
                    <Label htmlFor="q14-oem" className="font-normal cursor-pointer">
                      OEM (Roche, Leica, Dako, PathnSitu, Cell Marque, Biogenex, BioSB)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="channel" id="q14-channel" />
                    <Label htmlFor="q14-channel" className="font-normal cursor-pointer">
                      Channel Partners / Distributors
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="others" id="q14-others" />
                    <Label htmlFor="q14-others" className="font-normal cursor-pointer">
                      Others (Please specify – bank loan, etc)
                    </Label>
                  </div>
                </div>
              </RadioGroup>
              {value?.rentalProvider === 'others' && (
                <Textarea
                  value={value?.rentalProviderOther || ''}
                  onChange={(e) => onChange({ ...value, model: value?.model || '', rentalProviderOther: e.target.value })}
                  placeholder="Please specify..."
                  className="mt-2"
                  rows={2}
                />
              )}
            </div>

            <div>
              <Label className="mb-2 block font-semibold">What is the contract period?</Label>
              <RadioGroup 
                value={value?.contractPeriod || ''} 
                onValueChange={(val) => onChange({ ...value, model: value?.model || '', contractPeriod: val })}
              >
                <div className="space-y-3">
                  {['<3 years', '3-5 years', '5-7 years', '>7 years'].map((option) => (
                    <div key={option} className="flex items-center space-x-3">
                      <RadioGroupItem value={option} id={`q14-period-${option}`} />
                      <Label htmlFor={`q14-period-${option}`} className="font-normal cursor-pointer">
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label className="mb-2 block font-semibold">Which consumables are covered in the rental reagent contract?</Label>
              <RadioGroup 
                value={value?.consumablesCovered || ''} 
                onValueChange={(val) => onChange({ ...value, model: value?.model || '', consumablesCovered: val })}
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="primary" id="q14-primary" />
                    <Label htmlFor="q14-primary" className="font-normal cursor-pointer">
                      Primary antibodies
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="secondary" id="q14-secondary" />
                    <Label htmlFor="q14-secondary" className="font-normal cursor-pointer">
                      Secondary antibodies
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="both" id="q14-both" />
                    <Label htmlFor="q14-both" className="font-normal cursor-pointer">
                      Primary and secondary antibodies
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {showPrimaryAntibodyQuestions && (
              <>
                <div>
                  <Label className="mb-2 block font-semibold">
                    Why are primary antibodies contracted in rental reagent contract?
                  </Label>
                  <RadioGroup 
                    value={value?.primaryAntibodyReason || ''} 
                    onValueChange={(val) => onChange({ ...value, model: value?.model || '', primaryAntibodyReason: val })}
                  >
                    <div className="space-y-3">
                      {[
                        'To meet the requirement for rental reagent contract',
                        'Compatibility between instruments and primary antibodies',
                        'Volume of reagent',
                        'Pricing of reagents',
                        'Pack sizes',
                        'Lack of availability of competitors',
                        'Good test results',
                        'Others'
                      ].map((option) => (
                        <div key={option} className="flex items-center space-x-3">
                          <RadioGroupItem value={option} id={`q14-reason-${option}`} />
                          <Label htmlFor={`q14-reason-${option}`} className="font-normal cursor-pointer">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                  {value?.primaryAntibodyReason === 'Others' && (
                    <Textarea
                      value={value?.primaryAntibodyReasonOther || ''}
                      onChange={(e) => onChange({ ...value, model: value?.model || '', primaryAntibodyReasonOther: e.target.value })}
                      placeholder="Please specify..."
                      className="mt-2"
                      rows={2}
                    />
                  )}
                </div>

                <div>
                  <Label className="mb-2 block font-semibold">
                    Which are the key primary antibodies contracted?
                  </Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Select all that apply</p>
                  <div className="grid grid-cols-2 gap-3">
                    {antibodies.map((antibody) => (
                      <div key={antibody} className="flex items-center space-x-3">
                        <Checkbox
                          id={`q14-antibody-${antibody}`}
                          checked={value?.keyAntibodies?.includes(antibody) || false}
                          onCheckedChange={(checked) => handleAntibodyToggle(antibody, checked as boolean)}
                        />
                        <Label htmlFor={`q14-antibody-${antibody}`} className="font-normal cursor-pointer">
                          {antibody}
                        </Label>
                      </div>
                    ))}
                  </div>
                  {value?.keyAntibodies?.includes('Others') && (
                    <Textarea
                      value={value?.keyAntibodiesOther || ''}
                      onChange={(e) => onChange({ ...value, model: value?.model || '', keyAntibodiesOther: e.target.value })}
                      placeholder="Please specify other antibodies..."
                      className="mt-3"
                      rows={2}
                    />
                  )}
                </div>
              </>
            )}
          </div>
        </>
      )}

      {value?.model === 'capex' && (
        <>
          <Separator />
          <div className="pl-4 border-l-4 border-blue-200 dark:border-blue-800">
            <Label className="mb-2 block font-semibold">
              What is the average lifetime of the Immunohistochemistry (IHC) instrument used?
            </Label>
            <RadioGroup 
              value={value?.instrumentLifetime || ''} 
              onValueChange={(val) => onChange({ ...value, model: value?.model || '', instrumentLifetime: val })}
            >
              <div className="space-y-3">
                {['<3 years', '3 – 5 years', '5 – 10 years', '>10 years'].map((option) => (
                  <div key={option} className="flex items-center space-x-3">
                    <RadioGroupItem value={option} id={`q14-lifetime-${option}`} />
                    <Label htmlFor={`q14-lifetime-${option}`} className="font-normal cursor-pointer">
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>
        </>
      )}
    </div>
  );
}
