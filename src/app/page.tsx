
"use client";

import { useState } from "react";
import Header from "@/components/Header";
import RequestInput from "@/components/RequestInput";
import RequirementsDashboard from "@/components/RequirementsDashboard";
import ProjectBrief from "@/components/ProjectBrief";
import SmartReview from "@/components/SmartReview";
import { analyzeRequest } from "@/lib/analyzer";
import { verifyAnalysis } from "@/lib/verification";
import type { AnalysisResult } from "@/types/requirement";

export default function Home() {
  const [result, setResult] =
    useState<AnalysisResult | null>(null);

  const [version, setVersion] = useState(0);
  const [briefVersion, setBriefVersion] = useState(0);

  const handleAnalyse = (request: string) => {
    setResult(verifyAnalysis(analyzeRequest(request)));
    setVersion((v) => v + 1);
    setBriefVersion((v) => v + 1);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="text-4xl font-bold tracking-tight">
          Clarify before you commit.
        </h2>

        <p className="mt-4 text-lg text-slate-500">
          Transform vague client requests into
          evidence-grounded project requirements.
        </p>

        <RequestInput onAnalyse={handleAnalyse} />

        {result && (
          <>
            <RequirementsDashboard
              key={`dashboard-${version}`}
              result={result}
            />

            <SmartReview
              key={`review-${version}`}
              result={result}
              onUpdate={(updated) => {
                setResult(updated);
                setBriefVersion((v) => v + 1);
              }}
            />

            <ProjectBrief
              key={`brief-${briefVersion}`}
              result={result}
            />
          </>
        )}
      </section>
    </main>
  );
}
