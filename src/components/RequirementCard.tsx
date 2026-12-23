
import {
  CheckCircle2,
  AlertCircle,
  XCircle,
  Quote,
  MessageCircleQuestion,
} from "lucide-react";

import type {
  Requirement,
} from "@/types/requirement";

interface RequirementCardProps {
  requirement: Requirement;
}

const statusConfig = {
  confirmed: {
    label: "Confirmed",
    icon: CheckCircle2,
    style: "bg-green-100 text-green-700",
  },
  unclear: {
    label: "Unclear",
    icon: AlertCircle,
    style: "bg-amber-100 text-amber-700",
  },
  missing: {
    label: "Missing",
    icon: XCircle,
    style: "bg-red-100 text-red-700",
  },
};

export default function RequirementCard({
  requirement,
}: RequirementCardProps) {

  const config = statusConfig[requirement.status];
  const StatusIcon = config.icon;

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

      {/* Requirement title and status */}
      <div className="flex flex-wrap items-center justify-between gap-3">

        <h3 className="font-semibold text-slate-900">
          {requirement.title}
        </h3>

        <span
          className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${config.style}`}
        >
          <StatusIcon size={14} />
          {config.label}
        </span>

      </div>

      {/* Extracted requirement */}
      <p className="mt-4 whitespace-pre-wrap break-words text-slate-700">
        {requirement.value}
      </p>

      {/* Supporting evidence */}
      <div className="mt-4 rounded-lg bg-slate-100 p-3">

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Quote size={14} />
          SOURCE EVIDENCE
        </div>

        <p className="mt-2 whitespace-pre-wrap break-words text-sm text-slate-700">
          {requirement.evidence
            ? `“${requirement.evidence}”`
            : "No supporting evidence found."}
        </p>

      </div>

      {/* Clarification question */}
      {requirement.question && (
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3">

          <div className="flex items-center gap-2 text-sm font-semibold text-amber-800">
            <MessageCircleQuestion size={16} />
            Clarification Required
          </div>

          <p className="mt-2 text-sm text-amber-900">
            {requirement.question}
          </p>

        </div>
      )}

    </article>
  );
}
