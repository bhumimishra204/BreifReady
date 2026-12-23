
"use client";

import { useState } from "react";
import {
  MessageSquare,
  Sparkles,
  Trash2,
  ShieldCheck,
} from "lucide-react";

interface RequestInputProps {
  onAnalyse: (request: string) => void;
}

const MAX_LENGTH = 12000;

export default function RequestInput({
  onAnalyse,
}: RequestInputProps) {
  const [request, setRequest] = useState("");

  const handleAnalyse = () => {
    if (!request.trim()) return;

    onAnalyse(request.trim());
  };

  const loadExample = () => {
    setRequest("Build a modern website quickly.");
  };

  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      {/* Section heading */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MessageSquare
            size={20}
            className="text-emerald-700"
          />

          <h3 className="text-lg font-semibold">
            Client Request
          </h3>
        </div>

        <button
          type="button"
          onClick={loadExample}
          className="text-sm font-medium text-emerald-700 hover:underline"
        >
          Try example
        </button>
      </div>

      {/* Client message input */}
      <textarea
        aria-label="Client project request"
        value={request}
        maxLength={MAX_LENGTH}
        onChange={(e) => setRequest(e.target.value)}
        placeholder="Paste your client's WhatsApp message, email or project request here..."
        className="mt-5 min-h-48 w-full resize-y rounded-xl border border-slate-300 bg-slate-50 p-4 text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
      />

      {/* Character counter and clear button */}
      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm text-slate-500">
          {request.length} / {MAX_LENGTH} characters
        </span>

        <button
          type="button"
          onClick={() => setRequest("")}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-red-600"
        >
          <Trash2 size={16} />
          Clear
        </button>
      </div>

      {/* Privacy notice */}
      <div className="mt-5 flex items-start gap-2 rounded-lg bg-slate-100 p-3">
        <ShieldCheck
          size={18}
          className="shrink-0 text-emerald-700"
        />

        <p className="text-xs text-slate-600">
          Remove sensitive client information before
          submitting your request for analysis.
        </p>
      </div>

      {/* Analyse button */}
      <button
        type="button"
        onClick={handleAnalyse}
        disabled={!request.trim()}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Sparkles size={20} />
        Analyse Request
      </button>

    </section>
  );
}
