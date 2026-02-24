// Survey response types for all 23 questions

export interface UserInfo {
  name: string;
  designation: string;
  contactNumber: string;
}

export interface Q1Response {
  manually: boolean;
  semiAutomated: boolean;
  fullyAutomated: boolean;
}

export interface Q2Response {
  year: number;
}

export interface Q3Response {
  range: string;
}

export interface Q4Response {
  breastCancer: number;
  cervicalOvarianUterine: number;
  lipOralCavity: number;
  larynxNasopharynx: number;
  prostateTesticular: number;
  colonRectum: number;
  thyroid: number;
  esophagealStomach: number;
  nonHodgkinLeukemia: number;
  kidneyBladder: number;
  lungTrachealBronchus: number;
  liverGallbladderBiliary: number;
  others: number;
  othersSpecify?: string;
  [key: string]: number | string | undefined;
}

export interface Q5Response {
  roche: number;
  dako: number;
  leica: number;
  cellMarque: number;
  pathnSitu: number;
  biogenex: number;
  bioSB: number;
  other: number;
  otherSpecify?: string;
  [key: string]: number | string | undefined;
}

export interface BrandDistribution {
  roche: number;
  dako: number;
  leica: number;
  cellMarque: number;
  pathnSitu: number;
  biogenex: number;
  bioSB: number;
  other: number;
  otherSpecify?: string;
  [key: string]: number | string | undefined;
}

export interface Q5FollowUpResponse {
  cdxDistribution?: BrandDistribution;
  breastCancerDistribution?: BrandDistribution;
  headNeckDistribution?: BrandDistribution;
  cervicalOvarianUterineDistribution?: BrandDistribution;
  giCancerDistribution?: BrandDistribution;
  lungCancerDistribution?: BrandDistribution;
}

export interface AntibodyDistribution {
  er: number;
  pr: number;
  her2: number;
  ki67: number;
  p63: number;
  cytokeratin56: number;
  napsinA: number;
  p40: number;
  ttf1: number;
  alk: number;
  pdl1: number;
  cytokeratin7: number;
  cytokeratin20: number;
  psap: number;
  cd3: number;
  cd5: number;
  cd10: number;
  cd20: number;
  pax5: number;
  panCK: number;
  others: number;
  othersSpecify?: string;
  [key: string]: number | string | undefined;
}

export type Q6Response = AntibodyDistribution;

export interface Q7Response {
  vendors: string[];
  otherSpecify?: string;
}

export interface InstrumentBrand {
  brand: string;
  count: number;
}

export interface Q8Response {
  instruments: InstrumentBrand[];
  otherSpecify?: string;
}

export interface InstrumentFollowUp {
  instrumentType: string;
  runsPerDay: string;
  slidesPerRun: string;
  slidesPerRunOther?: string;
  runTimePerCycle: string;
}

export interface Q8FollowUpResponse {
  [key: string]: InstrumentFollowUp;
}

export interface Q9Response {
  brands: string[];
  otherSpecify?: string;
}

export interface Q10Response {
  brands: string[];
  otherSpecify?: string;
}

export interface Q11Response {
  brands: string[];
  otherSpecify?: string;
}

export interface Q12Response {
  priceRange: string;
}

export interface Q13Response {
  priceRange: string;
}

export interface Q14Response {
  model: string;
  rentalProvider?: string;
  rentalProviderOther?: string;
  contractPeriod?: string;
  instrumentLifetime?: string;
  consumablesCovered?: string;
  primaryAntibodyReason?: string;
  primaryAntibodyReasonOther?: string;
  keyAntibodies?: string[];
  keyAntibodiesOther?: string;
}

export interface Q15Response {
  costRange: string;
}

export interface Q16Response {
  primaryAntibodyCost: number;
  detectionKitCost: number;
  ancillariesCost: number;
  [key: string]: number;
}

export interface Q17Response {
  quantity: string;
}

export interface Q18Response {
  quantity: string;
}

export interface Q19Response {
  method: string;
}

export interface Q20Response {
  dilutionRatio: string;
}

export interface Q21Response {
  margin: string;
}

export interface Q22Response {
  margin: string;
}

export interface Q23Response {
  change: string;
}

export interface SurveyState {
  userInfo?: UserInfo;
  q1?: Q1Response;
  q2?: Q2Response;
  q3?: Q3Response;
  q4?: Q4Response;
  q5?: Q5Response;
  q5FollowUp?: Q5FollowUpResponse;
  q6?: Q6Response;
  q7?: Q7Response;
  q8?: Q8Response;
  q8FollowUp?: Q8FollowUpResponse;
  q9?: Q9Response;
  q10?: Q10Response;
  q11?: Q11Response;
  q12?: Q12Response;
  q13?: Q13Response;
  q14?: Q14Response;
  q15?: Q15Response;
  q16?: Q16Response;
  q17?: Q17Response;
  q18?: Q18Response;
  q19?: Q19Response;
  q20?: Q20Response;
  q21?: Q21Response;
  q22?: Q22Response;
  q23?: Q23Response;
}
