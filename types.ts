export interface AnalysisResult {
  diseaseName: string;
  confidence: string;
  description: string;
  organicSolution: string;
  chemicalSolution: string;
  preventativeMeasures: string;
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface UploadedImage {
  base64: string;
  mimeType: string;
  previewUrl: string;
}
