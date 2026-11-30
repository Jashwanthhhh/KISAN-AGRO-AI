export type LangMode = 'te' | 'en' | 'both';

export type TabId = 'home' | 'advisor' | 'leaf' | 'soil' | 'ledger' | 'reels';

export interface BilingualText {
  te: string;
  en: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  userText?: string;
  replyTe?: string;
  replyEn?: string;
  quickTipTe?: string;
  quickTipEn?: string;
  timestamp: string;
}

export interface OrganicRemedy {
  titleTe: string;
  titleEn: string;
  stepsTe: string;
  stepsEn: string;
  costInr: string;
}

export interface ChemicalTreatment {
  nameTe: string;
  nameEn: string;
  dosageTe: string;
  dosageEn: string;
  priceInr: string;
  safetyTe: string;
  safetyEn: string;
}

export interface LeafDiagnosis {
  cropTe: string;
  cropEn: string;
  diseaseTe: string;
  diseaseEn: string;
  severity: 'Healthy' | 'Low' | 'Medium' | 'High' | string;
  severityTe: string;
  severityEn: string;
  summaryTe: string;
  summaryEn: string;
  organicRemedies: OrganicRemedy[];
  chemicalTreatments: ChemicalTreatment[];
  preventionTe: string;
  preventionEn: string;
}

export interface RecommendedCrop {
  cropTe: string;
  cropEn: string;
  expectedProfitPerAcreInr: string;
  durationDays: string;
  reasonTe: string;
  reasonEn: string;
}

export interface FertilizerTip {
  stageTe: string;
  stageEn: string;
  adviceTe: string;
  adviceEn: string;
}

export interface SoilReport {
  soilTypeTe: string;
  soilTypeEn: string;
  phEstimate: string;
  drainageTe: string;
  drainageEn: string;
  organicMatterTe: string;
  organicMatterEn: string;
  summaryTe: string;
  summaryEn: string;
  topCrops: RecommendedCrop[];
  fertilizerTips: FertilizerTip[];
  irrigationTe: string;
  irrigationEn: string;
}

export interface LedgerRecord {
  id: string;
  season: string;
  cropTe: string;
  cropEn: string;
  diseaseTe: string;
  diseaseEn: string;
  cost: number;
  revenue: number;
  acres: number;
}

export interface RotationAdvice {
  headlineTe: string;
  headlineEn: string;
  diseasePatternTe: string;
  diseasePatternEn: string;
  profitInsightTe: string;
  profitInsightEn: string;
  recommendedNextCropTe: string;
  recommendedNextCropEn: string;
  intercropIdeaTe: string;
  intercropIdeaEn: string;
  expectedMarginLiftTe: string;
  expectedMarginLiftEn: string;
  actionSteps: Array<{ stepTe: string; stepEn: string }>;
}

export interface AgriReel {
  id: string;
  categoryTe: string;
  categoryEn: string;
  titleTe: string;
  titleEn: string;
  duration: string;
  savingsTe: string;
  savingsEn: string;
  imageUrl?: string;
  visualTheme?: 'intercrop' | 'jeevamrutham';
  summaryTe: string;
  summaryEn: string;
  stepsTe: string[];
  stepsEn: string[];
  narrationTe: string;
  narrationEn: string;
  advisorPromptTe: string;
  advisorPromptEn: string;
  likes: number;
}
