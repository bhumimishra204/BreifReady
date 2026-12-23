
import {
  CheckCircle2,
  AlertCircle,
  XCircle,
} from "lucide-react";

import type { AnalysisResult } from "@/types/requirement";

interface AnalysisSummaryProps {
  summary: AnalysisResult["summary"];
}

export default function AnalysisSummary({
  summary,
}: AnalysisSummaryProps) {

  const coverage = summary.total
    ? Math.round(
        (summary.confirmed / summary.total) * 100
      )
    : 0;

  const unresolved =
    summary.unclear + summary.missing;

  const stats = [
    {
      label: "Confirmed",
      count: summary.confirmed,
      icon: CheckCircle2,
      style: "bg-green-50 text-green-700 border-green-200",
    },
    {
      label: "Unclear",
      count: summary.unclear,
      icon: AlertCircle,
      style: "bg-amber-50 text-amber-700 border-amber-200",
    },
    {
      label: "Missing",
      count: summary.missing,
      icon: XCircle,
      style: "bg-red-50 text-red-700 border-red-200",
    },
  ];

  return (
    <div className="space-y-5">

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className={`rounded-xl border p-5 ${stat.style}`}
            >
              <div className="flex items-center gap-2">
                <Icon size={20} />
                <span className="font-medium">
                  {stat.label}
                </span>
              </div>

              <p className="mt-3 text-3xl font-bold">
                {stat.count}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">

        <div className="flex items-center justify-between">
          <h3 className="font-semibold">
            Requirement Coverage
          </h3>

          <span className="text-xl font-bold text-emerald-700">
            {coverage}%
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="Requirement coverage"
          aria-valuenow={coverage}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200"
        >
          <div
            className="h-full rounded-full bg-emerald-600 transition-all duration-500"
            style={{ width: `${coverage}%` }}
          />
        </div>

        <p className="mt-3 text-sm text-slate-500">
          {summary.confirmed} of {summary.total}
          {" "}requirement areas classified as confirmed.
        </p>

        <p className="mt-2 text-sm font-medium text-slate-700">
          {unresolved > 0
            ? `${unresolved} areas still require clarification.`
            : "All areas classified as confirmed. Human review required."}
        </p>

      </div>

    </div>
  );
}
