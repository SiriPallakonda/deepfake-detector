
export enum Decision {
  REAL = "REAL",
  FAKE = "FAKE",
}

export interface AnalysisResult {
  imgSrc: string;
  decision: Decision;
  reason: string;
}
