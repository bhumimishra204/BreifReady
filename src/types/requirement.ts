
export type RequirementStatus =
  | "confirmed"
  | "unclear"
  | "missing";

export interface Requirement {
  id: string;
  title: string;
  value: string;
  status: RequirementStatus;
  evidence: string | null;
  question: string | null;
}

export interface RequirementRule {
  id: string;
  title: string;
  clearPatterns: RegExp[];
  unclearPatterns: RegExp[];
  question: string;
}

export interface AnalysisResult {
  originalRequest: string;
  requirements: Requirement[];
  summary: {
    total: number;
    confirmed: number;
    unclear: number;
    missing: number;
  };
}
