
"use client";

import { useState } from "react";
import { ClipboardCheck } from "lucide-react";

import AnalysisSummary from "./AnalysisSummary";
import RequirementCard from "./RequirementCard";

import type {
  AnalysisResult,
  RequirementStatus,
} from "@/types/requirement";

interface DashboardProps {
  result: AnalysisResult;
}

type Filter = "all" | RequirementStatus;

const filters: { label: string; value: Filter }[] = [
  { label: "All", value: "all" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Unclear", value: "unclear" },
  { label: "Missing", value: "missing" },
];

export default function RequirementsDashboard({
  result,
}: DashboardProps) {

  const [filter, setFilter] = useState<Filter>("all");

  const visibleRequirements =
    result.requirements.filter(
      (requirement) =>
        filter === "all" ||
        requirement.status === filter
    );

  return (
    <section className="mt-10 space-y-6">

      <div className="flex items-center gap-3">
        <ClipboardCheck
          size={26}
          className="text-emerald-700"
        />

        <h2 className="text-2xl font-bold">
          Requirement Analysis
        </h2>
      </div>

      <p className="text-sm text-slate-500">
        Rule-based analysis. Review all findings
        before committing to the project.
      </p>

      <AnalysisSummary summary={result.summary} />

      {/* Filter buttons */}
      <div className="flex flex-wrap gap-2">

        {filters.map((item) => (
          <button
            key={item.value}
            type="button"
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              filter === item.value
                ? "bg-emerald-700 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
            }`}
          >
            {item.label}
          </button>
        ))}

      </div>

      {/* Requirement cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

        {visibleRequirements.map((requirement) => (
          <RequirementCard
            key={requirement.id}
            requirement={requirement}
          />
        ))}

      </div>

      {visibleRequirements.length === 0 && (
        <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-500">
          No requirements found in this category.
        </p>
      )}

    </section>
  );
}
