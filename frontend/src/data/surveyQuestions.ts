// Survey questions data structure with all question text, options, and metadata

export interface QuestionOption {
  value: string;
  label: string;
  hasOtherField?: boolean;
}

export interface Question {
  id: string;
  section: string;
  text: string;
  type: 'radio' | 'checkbox' | 'number' | 'year' | 'percentage' | 'text' | 'matrix';
  options?: QuestionOption[];
  note?: string;
  example?: string;
  maxSelections?: number;
  percentageFields?: { key: string; label: string }[];
  matrixBrands?: string[];
}

export const SECTIONS = {
  TEST_METHODS: 'Test Methods & Lab Setup',
  PRIMARY_ANTIBODY: 'Primary Antibody Product Usage',
  INSTRUMENT: 'Instrument Product Usage',
  MARGINS: 'Margins & Referrals'
};

export const BRAND_OPTIONS: QuestionOption[] = [
  { value: 'roche', label: 'Roche' },
  { value: 'dako', label: 'Dako' },
  { value: 'leica', label: 'Leica (Novocastra)' },
  { value: 'cellMarque', label: 'Cell Marque' },
  { value: 'pathnSitu', label: 'PathnSitu' },
  { value: 'biogenex', label: 'Biogenex' },
  { value: 'bioSB', label: 'BioSB' },
  { value: 'other', label: 'Other (Specify)', hasOtherField: true }
];

export const INSTRUMENT_BRAND_OPTIONS: QuestionOption[] = [
  { value: 'rocheVentana20', label: 'Roche (Ventana) (20 slide)' },
  { value: 'rocheVentana30', label: 'Roche (Ventana) (30 slide)' },
  { value: 'dako', label: 'Dako' },
  { value: 'leicaBond', label: 'Leica (BOND)' },
  { value: 'cellMarqueMidas', label: 'Cell Marque (Midas)' },
  { value: 'pathnSitu', label: 'PathnSitu' },
  { value: 'biogenexXmatrx', label: 'Biogenex (Xmatrx)' },
  { value: 'bioSBTintostainer', label: 'BioSB (Tintostainer)' },
  { value: 'other', label: 'Other (Specify)', hasOtherField: true }
];

export const ANTIBODY_OPTIONS = [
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
  { key: 'others', label: 'Others (Specify)' }
];

export const SURVEY_QUESTIONS: Question[] = [
  {
    id: 'q1',
    section: SECTIONS.TEST_METHODS,
    text: 'How do you conduct IHC tests at your lab?',
    type: 'checkbox',
    options: [
      { value: 'manually', label: 'Manually' },
      { 
        value: 'semiAutomated', 
        label: 'Using semi-automated instrument(s) (requiring manual handling for steps such as washing, reagent application, slide loading, etc., eg. Dako Autostainer Link 48)' 
      },
      { 
        value: 'fullyAutomated', 
        label: 'Using fully automated instrument(s) (requiring minimal to no human intervention for all IHC steps, eg. Leica BOND, Roche ULTRA)' 
      }
    ]
  },
  {
    id: 'q2',
    section: SECTIONS.TEST_METHODS,
    text: 'In which year was histopathology and Immunohistochemistry (IHC) lab set up?',
    type: 'year'
  },
  {
    id: 'q3',
    section: SECTIONS.PRIMARY_ANTIBODY,
    text: 'Which of the following best describes the number of unique primary antibodies (i.e., different biomarker targets, irrespective of the brand, supplier or clone) that you currently use at your lab for IHC (Immunohistochemistry)?',
    type: 'radio',
    options: [
      { value: '<30', label: '<30' },
      { value: '30-50', label: '30 – 50' },
      { value: '50-80', label: '50 – 80' },
      { value: '80-150', label: '80 – 150' },
      { value: '150-300', label: '150 – 300' },
      { value: '>300', label: '>300' }
    ]
  },
  {
    id: 'q4',
    section: SECTIONS.PRIMARY_ANTIBODY,
    text: 'Approximately what percentage of your total IHC slide volume is accounted for by each of the following cancer types currently? Please ensure that the total across all cancer types sums to 100%.',
    type: 'percentage',
    percentageFields: [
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
      { key: 'others', label: 'Others (Specify)' }
    ]
  },
  {
    id: 'q5',
    section: SECTIONS.PRIMARY_ANTIBODY,
    text: 'What is the current % distribution of total slides that are tested for Immunohistochemistry (IHC) by the primary antibody brand(s)?',
    type: 'percentage',
    percentageFields: BRAND_OPTIONS.map(opt => ({ key: opt.value, label: opt.label }))
  }
];
