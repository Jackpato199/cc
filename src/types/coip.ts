export type ContraventionClass =
  | 'Especial'
  | 'Primera Clase'
  | 'Segunda Clase'
  | 'Tercera Clase'
  | 'Cuarta Clase'
  | 'Quinta Clase'
  | 'Sexta Clase'
  | 'Séptima Clase';

export type ServiceType = 'Particular' | 'Transporte Público' | 'Comercial / Carga' | 'Estatal / Oficial';

export type ControlEntityId = 'ANT' | 'CTE' | 'AMT_UIO' | 'ATM_GYE' | 'EMOV_CUE' | 'MOVIDELNOR';

export interface ControlEntity {
  id: ControlEntityId;
  name: string;
  shortName: string;
  jurisdiction: string;
}

export interface CoipInfraction {
  id: string;
  article: string;
  numeral: string;
  classLabel: ContraventionClass;
  title: string;
  legalText: string;
  sbuPercentage: number; // e.g., 100 for 1 SBU, 50 for 50% SBU, 0 if special
  sbuMultiplier?: number; // e.g., 2 for 2 SBU
  pointsDeducted: number;
  pointsAffectedByLottv2021?: boolean; // Clarifies educational note on 5th-7th class points reform
  prisonDays: number; // 0 if none
  prisonRangeLabel?: string; // e.g. "5 a 15 días"
  vehicleRetention: boolean;
  retentionNote?: string;
  licenseSuspensionDays?: number;
  requiresSpeedInputs?: boolean;
  requiresAlcoholInput?: boolean;
  keywords: string[];
  exampleScenario: string;
}

export interface CitationFormData {
  folio: string;
  entityId: ControlEntityId;
  province: string;
  canton: string;
  date: string;
  time: string;
  location: string;
  agentCode: string;
  agentName: string;
  documentType: 'Cédula' | 'Pasaporte';
  driverId: string;
  driverName: string;
  licenseType: string;
  currentPoints: number;
  plate: string;
  vehicleBrand: string;
  vehicleModel: string;
  vehicleYear: string;
  vehicleColor: string;
  serviceType: ServiceType;
  infractionId: string;
  measuredSpeed?: number;
  speedLimit?: number;
  alcoholLevel?: number;
  observations: string;
  driverRefusedToSign: boolean;
}

export interface SavedCitation {
  id: string;
  savedAt: string;
  sbuValue: number;
  data: CitationFormData;
}

export interface CaseStudyPreset {
  id: string;
  title: string;
  summary: string;
  difficulty: 'Básico' | 'Intermedio' | 'Avanzado';
  formData: Partial<CitationFormData>;
}

export interface QuizQuestion {
  id: string;
  category: 'Tipificación COIP' | 'Multas y Puntos' | 'Procedimiento e Impugnación' | 'Casos Prácticos';
  question: string;
  options: string[];
  correctIndex: number;
  legalReference: string;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  date: string;
  score: number;
  total: number;
  category: string;
}
