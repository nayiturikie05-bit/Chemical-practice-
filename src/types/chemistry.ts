export type LanguageCode = 'en' | 'fr' | 'rw' | 'sw';

export type UserRole = 'student' | 'teacher' | 'technician' | 'admin';

export type SubscriptionTier =
  | 'free'
  | 'student_basic'
  | 'student_premium'
  | 'professional'
  | 'institutional';

export type AppView =
  | 'overview'
  | 'dashboard'
  | 'academy'
  | 'chemicals'
  | 'lab'
  | 'safety'
  | 'qc_env'
  | 'assistant'
  | 'exams'
  | 'library'
  | 'admin';

export type GhsCode =
  | 'GHS01'
  | 'GHS02'
  | 'GHS03'
  | 'GHS04'
  | 'GHS05'
  | 'GHS06'
  | 'GHS07'
  | 'GHS08'
  | 'GHS09';

export interface ChemicalProduct {
  id: string;
  name: string;
  iupacName: string;
  casNumber: string;
  formula: string;
  molarMass: string;
  category: 'Acid' | 'Base' | 'Solvent' | 'Oxidizer' | 'Salt' | 'Reagent';
  signalWord: 'Danger' | 'Warning' | 'None';
  ghsCodes: GhsCode[];
  physicalProperties: {
    state: string;
    boilingPoint: string;
    meltingPoint: string;
    density: string;
    solubility: string;
  };
  chemicalProperties: string;
  applications: string[];
  hazards: string[];
  hStatements: string[];
  pStatements: string[];
  ppeRequired: string[];
  storageGuidance: string;
  incompatibleWith: string[];
  disposalGuidance: string;
  firstAid: {
    inhalation: string;
    skin: string;
    eyes: string;
    ingestion: string;
  };
  sdsSummary: {
    section1Identification: string;
    section2Hazards: string;
    section4FirstAid: string;
    section7HandlingStorage: string;
    section8ExposurePpe: string;
    section13Disposal: string;
  };
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  safetyNote: string;
}

export interface AcademyLesson {
  id: string;
  title: string;
  discipline: 'General' | 'Organic' | 'Inorganic & Analytical' | 'Physical' | 'Equations & Stoichiometry';
  level: 1 | 2 | 3 | 4 | 5 | 6;
  durationMinutes: number;
  summary: string;
  keyEquation?: string;
  concepts: string[];
  safetyRule: string;
  quiz: QuizQuestion[];
}

export interface PeriodicElement {
  number: number;
  symbol: string;
  name: string;
  atomicMass: string;
  category: 'Nonmetal' | 'Noble Gas' | 'Alkali Metal' | 'Alkaline Earth' | 'Metalloid' | 'Halogen' | 'Transition Metal' | 'Post-Transition';
  group: number;
  period: number;
  oxidationStates: string;
  labRelevance: string;
}

export interface LabEquipment {
  id: string;
  name: string;
  category: 'Volumetric' | 'Analytical Instrument' | 'Containment & Safety' | 'Heating & Mixing';
  precision: string;
  purpose: string;
  calibrationRule: string;
  safetyChecklist: string[];
}

export interface GhsHazardInfo {
  code: GhsCode;
  title: string;
  meaning: string;
  examples: string;
  requiredAction: string;
}

export interface EmergencyContact {
  country: string;
  agency: string;
  phone: string;
  notes: string;
}

export interface WaterQualityStandard {
  parameter: string;
  unit: string;
  whoRwandaLimit: string;
  typicalMethod: string;
  environmentalImpact: string;
}

export interface LabLogEntry {
  id: string;
  experimentTitle: string;
  recordedAt: string;
  measuredValue: string;
  observation: string;
  safetyVerified: boolean;
}

export interface ExamAttempt {
  id: string;
  level: number;
  title: string;
  scorePercent: number;
  passed: boolean;
  date: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  role: UserRole;
  institution: string;
  country: string;
  tier: SubscriptionTier;
  currentLevel: 1 | 2 | 3 | 4 | 5 | 6;
  completedLessonIds: string[];
  bookmarkedChemicalIds: string[];
  bookmarkedLessonIds: string[];
  labLogs: LabLogEntry[];
  examAttempts: ExamAttempt[];
  registeredAt: string;
}
