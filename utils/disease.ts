import { DiseaseType, ConfidenceBreakdown } from '@/types/diagnosis';

export const diseaseColors: Record<DiseaseType, string> = {
  'Healthy': '#1B4D3E',
  'Black Pod Rot': '#1A1A1A',
  'Frosty Pod Rot': '#4A5568',
};

export const diseaseInterventions: Record<DiseaseType, string> = {
  'Healthy': 'Continue regular monitoring and maintenance practices. Ensure proper drainage and ventilation in the plantation.',
  'Black Pod Rot': '1. Remove and destroy infected pods immediately\n2. Apply copper-based fungicide to surrounding trees\n3. Improve drainage and reduce canopy density\n4. Harvest ripe pods promptly\n5. Monitor weekly for new infections',
  'Frosty Pod Rot': '1. Prune infected branches and pods\n2. Apply appropriate fungicides (check local recommendations)\n3. Increase air circulation by thinning canopy\n4. Remove plant debris from plantation floor\n5. Consider resistant varieties for replanting',
};

export const mockAIAnalysis = (imageUri: string): { disease: DiseaseType; confidence: number; breakdown: ConfidenceBreakdown[] } => {
  // Mock AI analysis - in production, this would call a real AI service
  const diseases: DiseaseType[] = ['Healthy', 'Black Pod Rot', 'Frosty Pod Rot'];
  const randomIndex = Math.floor(Math.random() * diseases.length);
  const disease = diseases[randomIndex];
  
  const confidence = 0.75 + Math.random() * 0.2; // 75-95%
  
  const breakdown: ConfidenceBreakdown[] = diseases.map(d => ({
    disease: d,
    percentage: d === disease ? confidence : (1 - confidence) / 2,
  }));

  return { disease, confidence, breakdown };
};
