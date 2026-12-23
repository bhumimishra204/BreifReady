
"use client";

import { useState } from "react";

import Header from "@/components/Header";
import RequestInput from "@/components/RequestInput";
import RequirementsDashboard from "@/components/RequirementsDashboard";

import { analyzeRequest } from "@/lib/analyzer";

import type {
  AnalysisResult,
} from "@/types/requirement";

export default function Home() {

  const [result, setResult] =
    useState<AnalysisResult | null>(null);

  const handleAnalyse = (request: string) => {
    const analysis = analyzeRequest(request);
    setResult(analysis);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      <Header />

      <section className="mx-auto max-w-5xl px-6 py-12">

        <h2 className="text-4xl font-bold tracking-tight">
          Clarify before you commit.
        </h2>

        <p className="mt-4 text-lg text-slate-500">
          Transform vague client requests into clear,
          actionable project requirements.
        </p>

        <RequestInput onAnalyse={handleAnalyse} />

        {result && (
          <RequirementsDashboard
            key={result.originalRequest}
            result={result}
          />
        )}

      </section>

    </main>
  );
}
