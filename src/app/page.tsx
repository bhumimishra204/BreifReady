
"use client";

import { useState } from "react";
import Header from "@/components/Header";
import RequestInput from "@/components/RequestInput";

export default function Home() {
  const [clientRequest, setClientRequest] = useState("");

  const handleAnalyse = (request: string) => {
    setClientRequest(request);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <section className="mx-auto max-w-4xl px-6 py-12">

        <h2 className="text-4xl font-bold tracking-tight">
          Clarify before you commit.
        </h2>

        <p className="mt-4 text-lg text-slate-500">
          Transform vague client requests into clear,
          actionable project requirements.
        </p>

        <RequestInput onAnalyse={handleAnalyse} />

        {clientRequest && (
          <section className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50 p-6">
            <h3 className="font-semibold text-emerald-800">
              Request received successfully
            </h3>

            <p className="mt-3 whitespace-pre-wrap break-words text-slate-700">
              {clientRequest}
            </p>

            <p className="mt-4 text-sm text-slate-500">
              Requirement analysis will appear here.
            </p>
          </section>
        )}

      </section>
    </main>
  );
}
