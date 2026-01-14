export type DiseaseType = 'Healthy' | 'Black Pod Rot' | 'Frosty Pod Rot';

export interface DiagnosisResult {
  id: string;
  imageUri: string;
  disease: DiseaseType;
  confidence: number;
  timestamp: number;
  intervention: string;
  synced: boolean;
}

export interface ConfidenceBreakdown {
  disease: DiseaseType;
  percentage: number;
}
