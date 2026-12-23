
import type { AnalysisResult } from "@/types/requirement";

export function numberSentences(text: string) {
  return (
    text.match(/[^.!?\n]+(?:[.!?]+|$)/g) ?? []
  )
    .map((sentence) => sentence.trim())
    .filter(Boolean)
    .map((text, index) => ({
      id: index + 1,
      text,
    }));
}

export function verifyAnalysis(
  result: AnalysisResult
): AnalysisResult {
  const requirements = result.requirements.map((item) => {
    if (item.status === "missing") {
      return {
        ...item,
        evidence: null,
        value: "To be confirmed",
      };
    }

    const valid =
      Boolean(item.evidence?.trim()) &&
      result.originalRequest.includes(item.evidence!);

    if (!valid) {
      return {
        ...item,
        status: "missing" as const,
        evidence: null,
        value: "To be confirmed",
        question:
          item.question ??
          `Can you clarify ${item.title.toLowerCase()}?`,
      };
    }

    return item;
  });

  return {
    ...result,
    requirements,
    summary: {
      total: requirements.length,
      confirmed: requirements.filter(
        (r) => r.status === "confirmed"
      ).length,
      unclear: requirements.filter(
        (r) => r.status === "unclear"
      ).length,
      missing: requirements.filter(
        (r) => r.status === "missing"
      ).length,
    },
  };
}

export function rankQuestions(result: AnalysisResult) {
  const weights: Record<string, number> = {
    deliverable: 5,
    pages: 5,
    timeline: 4,
    budget: 4,
    acceptance: 4,
    content: 3,
    design: 2,
  };

  return result.requirements
    .filter((r) => r.status !== "confirmed")
    .map((r) => ({
      ...r,
      priority: weights[r.id] ?? 1,
    }))
    .sort((a, b) => b.priority - a.priority);
}
