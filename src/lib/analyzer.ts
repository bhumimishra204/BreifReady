
import { requirementRules } from "@/lib/rules";

import type {
  Requirement,
  AnalysisResult,
} from "@/types/requirement";

function findEvidence(
  request: string,
  patterns: RegExp[]
): string | null {
  for (const pattern of patterns) {
    const match = request.match(pattern);

    if (match) {
      return match[0];
    }
  }

  return null;
}

export function analyzeRequest(
  request: string
): AnalysisResult {
  const requirements: Requirement[] =
    requirementRules.map((rule) => {

      const clearEvidence = findEvidence(
        request,
        rule.clearPatterns
      );

      const unclearEvidence = findEvidence(
        request,
        rule.unclearPatterns
      );

      // Explicit information found
    if (
  clearEvidence &&
  (
    !unclearEvidence ||
    clearEvidence
      .toLowerCase()
      .includes(unclearEvidence.toLowerCase())
  )
){
        return {
          id: rule.id,
          title: rule.title,
          value: clearEvidence,
          status: "confirmed",
          evidence: clearEvidence,
          question: null,
        };
      }

      // Ambiguous or incomplete information
      if (unclearEvidence || clearEvidence) {
        const evidence =
          unclearEvidence ?? clearEvidence;

        return {
          id: rule.id,
          title: rule.title,
          value: evidence ?? "To be confirmed",
          status: "unclear",
          evidence,
          question: rule.question,
        };
      }

      // No supporting information found
      return {
        id: rule.id,
        title: rule.title,
        value: "To be confirmed",
        status: "missing",
        evidence: null,
        question: rule.question,
      };
    });

  return {
    originalRequest: request,
    requirements,

    summary: {
      total: requirements.length,

      confirmed: requirements.filter(
        (item) => item.status === "confirmed"
      ).length,

      unclear: requirements.filter(
        (item) => item.status === "unclear"
      ).length,

      missing: requirements.filter(
        (item) => item.status === "missing"
      ).length,
    },
  };
}

