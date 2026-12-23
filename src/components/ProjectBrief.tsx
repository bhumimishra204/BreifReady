
"use client";

import { useState } from "react";

import {
  FileText,
  Copy,
  Download,
  RotateCcw,
  Check,
} from "lucide-react";

import { generateBrief } from "@/lib/briefGenerator";

import type {
  AnalysisResult,
} from "@/types/requirement";

interface ProjectBriefProps {
  result: AnalysisResult;
}

export default function ProjectBrief({
  result,
}: ProjectBriefProps) {

  const originalBrief = generateBrief(result);

  const [brief, setBrief] = useState(originalBrief);

  const [copied, setCopied] = useState(false);

  const [feedback, setFeedback] = useState("");

  // Copy brief to clipboard
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(brief);

      setCopied(true);
      setFeedback("Brief copied successfully.");
    } catch {
      setCopied(false);
      setFeedback(
        "Unable to copy. Please copy the text manually."
      );
    }
  };

  // Download brief as a text file
  const handleDownload = () => {
    const blob = new Blob([brief], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "briefready-project-brief.txt";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    setFeedback("Brief download requested.");
  };

  // Reset manual changes
  const handleReset = () => {
    setBrief(originalBrief);
    setCopied(false);
    setFeedback("Original brief restored.");
  };

  return (
    <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      {/* Heading */}
      <div className="flex items-center justify-between gap-3">

        <div className="flex items-center gap-3">
          <FileText
            size={24}
            className="text-emerald-700"
          />

          <h2 className="text-2xl font-bold">
            Project Brief
          </h2>
        </div>

        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
          Draft
        </span>

      </div>

      <p className="mt-3 text-sm text-slate-500">
        Review and edit the generated brief before
        sharing it with your client.
      </p>

      {/* Editable brief */}
      <textarea
        aria-label="Editable project brief"
        value={brief}
        onChange={(e) => {
          setBrief(e.target.value);
          setCopied(false);
          setFeedback("");
        }}
        className="mt-5 min-h-96 w-full resize-y rounded-xl border border-slate-300 bg-slate-50 p-4 font-mono text-sm leading-relaxed text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
      />

      {/* Action buttons */}
      <div className="mt-5 flex flex-wrap gap-3">

        <button
          type="button"
          onClick={handleCopy}
          disabled={!brief.trim()}
          className="flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-3 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
        >
          {copied ? (
            <Check size={18} />
          ) : (
            <Copy size={18} />
          )}

          {copied ? "Copied" : "Copy Brief"}
        </button>

        <button
          type="button"
          onClick={handleDownload}
          disabled={!brief.trim()}
          className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
        >
          <Download size={18} />
          Download Brief
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          <RotateCcw size={18} />
          Reset
        </button>

      </div>

      {/* Action feedback */}
      {feedback && (
        <p
          role="status"
          className="mt-3 text-sm text-slate-600"
        >
          {feedback}
        </p>
      )}

      {/* Review notice */}
      <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm text-amber-800">
          This brief is a draft. Review all requirements
          with your client before finalising the project.
          Manual edits do not update the analysis results.
        </p>
      </div>

    </section>
  );
}
