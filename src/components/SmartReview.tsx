
"use client";

import { useState } from "react";
import {
  ShieldCheck,
  ListChecks,
  MessageSquare,
} from "lucide-react";

import {
  numberSentences,
  rankQuestions,
  verifyAnalysis,
} from "@/lib/verification";

import { analyzeRequest } from "@/lib/analyzer";
import type { AnalysisResult } from "@/types/requirement";

interface Props {
  result: AnalysisResult;
  onUpdate: (result: AnalysisResult) => void;
}

export default function SmartReview({
  result,
  onUpdate,
}: Props) {
  const [reply, setReply] = useState("");
  const [proposal, setProposal] =
    useState<AnalysisResult | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  const sentences = numberSentences(
    result.originalRequest
  );

  const questions = rankQuestions(result);

  const changes = proposal
    ? proposal.requirements.filter((next) => {
        const previous = result.requirements.find(
          (r) => r.id === next.id
        );

        return (
          previous?.value !== next.value ||
          previous?.status !== next.status
        );
      })
    : [];

  function reviewReply() {
    if (!reply.trim()) return;

    const replyResult = analyzeRequest(reply.trim());

    const combined = {
      ...result,
      originalRequest:
        result.originalRequest +
        "\n\nCLIENT REPLY:\n" +
        reply.trim(),

      requirements: result.requirements.map((old) => {
        const next = replyResult.requirements.find(
          (r) => r.id === old.id
        );

        if (!next || next.status === "missing") {
          return old;
        }

        return next;
      }),
    };

    setProposal(verifyAnalysis(combined));
  }

  function approveReply() {
    if (!proposal) return;

    const entries = changes.map((next) => {
      const previous = result.requirements.find(
        (r) => r.id === next.id
      );

      return `${next.title}: ${previous?.value} → ${next.value}`;
    });

    setLogs((old) => [
      ...old,
      ...entries,
      "Client reply approved.",
    ]);

    onUpdate(proposal);
    setProposal(null);
    setReply("");
  }

  return (
    <div className="mt-10 space-y-6">

      {/* Proof Trace */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <ShieldCheck className="text-emerald-700" />
          Proof Trace & Coverage Map
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Every extracted claim must have an exact
          supporting quote.
        </p>

        <div className="mt-4 space-y-3">
          {sentences.map((sentence) => {
            const matched = result.requirements.filter(
              (r) =>
                r.evidence &&
                (
                  sentence.text.includes(r.evidence) ||
                  r.evidence.includes(sentence.text)
                )
            );

            return (
              <div
                key={sentence.id}
                className="rounded-lg border border-slate-200 p-3"
              >
                <p className="text-sm">
                  <strong>S{sentence.id}.</strong>{" "}
                  {sentence.text}
                </p>

                <p className="mt-2 text-xs font-medium text-emerald-700">
                  {matched.length
                    ? matched.map((r) => r.title).join(", ")
                    : "Not yet reviewed"}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-4 space-y-2">
          {result.requirements
            .filter((r) => r.evidence)
            .map((r) => (
              <div
                key={r.id}
                className="rounded-lg bg-emerald-50 p-3 text-sm"
              >
                <strong>{r.title}</strong>
                <p>Exact quote: “{r.evidence}”</p>
                <p className="text-emerald-700">
                  {result.originalRequest.includes(
                    r.evidence!
                  )
                    ? "Quote verified"
                    : "Quote not verified"}
                </p>
              </div>
            ))}
        </div>
      </section>

      {/* Ranked questions */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <ListChecks className="text-emerald-700" />
          Priority Clarification Questions
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Ranked by estimated project impact.
        </p>

        {questions.length === 0 && (
          <p className="mt-4">No unresolved areas detected.</p>
        )}

        {questions.map((q, index) => (
          <div
            key={q.id}
            className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-4"
          >
            <p className="text-sm font-bold text-amber-800">
              #{index + 1} — {q.title}
            </p>

            <p className="mt-1 text-sm">
              {q.question}
            </p>

            <p className="mt-2 text-xs text-amber-700">
              Estimated impact: {q.priority}/5
            </p>
          </div>
        ))}
      </section>

      {/* Readiness gate */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold">
          Project Readiness Gate
        </h2>

        <p className="mt-2 text-lg font-bold text-emerald-800">
          {questions.length
            ? "Clarification Required"
            : "Ready for Human Review"}
        </p>

        <p className="mt-2 text-sm text-slate-500">
          {questions.length} unresolved requirement areas.
        </p>
      </section>

      {/* Client reply loop */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <MessageSquare className="text-emerald-700" />
          Client Reply Review
        </h2>

        <textarea
          value={reply}
          onChange={(e) => {
            setReply(e.target.value);
            setProposal(null);
          }}
          placeholder="Paste your client's clarification or updated requirements..."
          className="mt-4 min-h-32 w-full rounded-xl border border-slate-300 p-4"
        />

        <button
          disabled={!reply.trim()}
          onClick={reviewReply}
          className="mt-3 rounded-lg bg-emerald-700 px-4 py-2 text-white disabled:opacity-50"
        >
          Review Client Reply
        </button>

        {proposal && (
          <div className="mt-4 space-y-3">
            <h3 className="font-bold">
              Proposed Changes
            </h3>

            {changes.length === 0 && (
              <p>No recognised requirement changes.</p>
            )}

            {changes.map((next) => {
              const old = result.requirements.find(
                (r) => r.id === next.id
              );

              return (
                <div
                  key={next.id}
                  className="rounded-lg border border-amber-200 bg-amber-50 p-3"
                >
                  <strong>{next.title}</strong>

                  <p className="mt-2 text-sm text-red-700">
                    Before: {old?.value}
                  </p>

                  <p className="text-sm text-green-700">
                    After: {next.value}
                  </p>

                  {old?.status === "confirmed" &&
                    old.value !== next.value && (
                      <p className="mt-2 text-xs font-bold text-amber-800">
                        Potential conflict with an existing requirement
                      </p>
                    )}
                </div>
              );
            })}

            <div className="flex gap-3">
              <button
                onClick={approveReply}
                className="rounded-lg bg-emerald-700 px-4 py-2 text-white"
              >
                Approve Changes
              </button>

              <button
                onClick={() => setProposal(null)}
                className="rounded-lg border px-4 py-2"
              >
                Reject
              </button>
            </div>
          </div>
        )}

        <h3 className="mt-6 font-bold">Change Log</h3>

        {logs.length === 0 && (
          <p className="mt-2 text-sm text-slate-500">
            No approved changes yet.
          </p>
        )}

        {logs.map((log, index) => (
          <p
            key={index}
            className="mt-2 rounded-lg bg-slate-100 p-3 text-sm"
          >
            {log}
          </p>
        ))}
      </section>
    </div>
  );
}
