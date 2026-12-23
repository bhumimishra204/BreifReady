
import { ShieldCheck } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-emerald-700 p-3 text-white">
            <ShieldCheck size={24} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-emerald-900">
              BriefReady
            </h1>

            <p className="text-xs text-slate-500">
              No Quote, No Claim
            </p>
          </div>
        </div>

        <span className="text-sm font-medium text-slate-500">
          Workspace
        </span>

      </div>
    </header>
  );
}
