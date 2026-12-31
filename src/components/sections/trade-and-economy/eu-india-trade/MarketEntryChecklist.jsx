import { useState } from "react";
import { entrySteps } from "../../../../content/trade-and-economy/eu-india-trade/marketEntry";
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

const COLOR_MAP = {
  blue: {
    badge: "bg-blue-100 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800",
    step: "bg-blue-600",
    ring: "ring-blue-200 dark:ring-blue-900/40",
    bar: "bg-blue-500",
    light: "bg-blue-50 dark:bg-blue-950/20",
    border: "border-blue-200 dark:border-blue-800",
    text: "text-blue-600 dark:text-blue-400",
  },
  indigo: {
    badge: "bg-indigo-100 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800",
    step: "bg-indigo-600",
    ring: "ring-indigo-200 dark:ring-indigo-900/40",
    bar: "bg-indigo-500",
    light: "bg-indigo-50 dark:bg-indigo-950/20",
    border: "border-indigo-200 dark:border-indigo-800",
    text: "text-indigo-600 dark:text-indigo-400",
  },
  orange: {
    badge: "bg-orange-100 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800",
    step: "bg-orange-500",
    ring: "ring-orange-200 dark:ring-orange-900/40",
    bar: "bg-orange-500",
    light: "bg-orange-50 dark:bg-orange-950/20",
    border: "border-orange-200 dark:border-orange-800",
    text: "text-orange-600 dark:text-orange-400",
  },
  emerald: {
    badge: "bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800",
    step: "bg-emerald-600",
    ring: "ring-emerald-200 dark:ring-emerald-900/40",
    bar: "bg-emerald-500",
    light: "bg-emerald-50 dark:bg-emerald-950/20",
    border: "border-emerald-200 dark:border-emerald-800",
    text: "text-emerald-600 dark:text-emerald-400",
  },
  amber: {
    badge: "bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800",
    step: "bg-amber-500",
    ring: "ring-amber-200 dark:ring-amber-900/40",
    bar: "bg-amber-500",
    light: "bg-amber-50 dark:bg-amber-950/20",
    border: "border-amber-200 dark:border-amber-800",
    text: "text-amber-600 dark:text-amber-400",
  },
  rose: {
    badge: "bg-rose-100 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800",
    step: "bg-rose-500",
    ring: "ring-rose-200 dark:ring-rose-900/40",
    bar: "bg-rose-500",
    light: "bg-rose-50 dark:bg-rose-950/20",
    border: "border-rose-200 dark:border-rose-800",
    text: "text-rose-600 dark:text-rose-400",
  },
};

export default function MarketEntryChecklist() {
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set());

  const toggleComplete = (idx, e) => {
    e.stopPropagation();
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const current = entrySteps[activeStep];
  const colors = COLOR_MAP[current.color];
  const progress = Math.round((completedSteps.size / entrySteps.length) * 100);

  return (
    <div className="w-full text-slate-900 dark:text-white">

      {/* Header */}
      <div className="text-center mb-12">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          Step-by-Step Execution
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mt-3 mb-4 tracking-tight">
          EU Company Entering India?{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500">
            Here's Your Roadmap
          </span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-base md:text-lg font-medium">
          A practical 6-step guide — from choosing your legal structure to your first B2B partner
          in India. Click steps to complete them and track your progress.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="max-w-4xl mx-auto mb-10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            Your Progress
          </span>
          <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            {completedSteps.size} / {entrySteps.length} steps
          </span>
        </div>
        <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        {completedSteps.size === entrySteps.length && (
          <p className="text-center text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-3 animate-pulse">
            🎉 All steps complete — you're ready to launch in India!
          </p>
        )}
      </div>

      {/* Main Layout */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left: Step List */}
        <div className="lg:col-span-5 flex flex-col gap-2">
          {entrySteps.map((s, idx) => {
            const isActive = activeStep === idx;
            const isDone = completedSteps.has(idx);
            const c = COLOR_MAP[s.color];
            return (
              // A div, not a button: the step's own "mark as done" button sits inside, and a button
              // inside a button is invalid HTML that browsers split apart.
              <div
                key={s.step}
                onClick={() => setActiveStep(idx)}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? `bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-lg ring-2 ${c.ring}`
                    : "bg-slate-50 dark:bg-slate-900/50 border-slate-100 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-900 hover:border-slate-200 dark:hover:border-slate-700"
                }`}
              >
                {/* Step Number / Check */}
                <button
                  type="button"
                  onClick={(e) => toggleComplete(idx, e)}
                  className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-sm font-extrabold transition-all duration-200 ${
                    isDone
                      ? "bg-emerald-500 text-white"
                      : isActive
                      ? `${c.step} text-white`
                      : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400"
                  }`}
                  aria-label={isDone ? `Unmark step ${s.step}` : `Mark step ${s.step} as done`}
                >
                  {isDone ? <CheckCircle2 size={16} /> : s.step}
                </button>

                <button type="button" aria-pressed={isActive} className="flex min-w-0 flex-1 items-center gap-4 text-left">
                  {/* Label */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded ${c.badge}`}>
                        {s.phase}
                      </span>
                      {isDone && (
                        <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                          ✓ Done
                        </span>
                      )}
                    </div>
                    <p className={`text-sm font-bold mt-1 leading-tight truncate ${isActive ? "text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-300"}`}>
                      {s.title}
                    </p>
                  </div>

                  {isActive && (
                    <ArrowRight size={16} className="shrink-0 text-slate-400 dark:text-slate-500" />
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Right: Detail Panel */}
        <div className="lg:col-span-7">
          <div className={`h-full bg-white dark:bg-slate-900 rounded-3xl border ${colors.border} shadow-xl p-7 md:p-9 flex flex-col gap-6 transition-all duration-300`}>

            {/* Panel Header */}
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center text-white font-extrabold text-lg ${colors.step}`}>
                {current.step}
              </div>
              <div>
                <span className={`text-[10px] font-mono font-bold uppercase tracking-widest ${colors.text}`}>
                  Step {current.step} — {current.phase}
                </span>
                <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5 leading-tight">
                  {current.title}
                </h3>
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed font-medium">
              {current.description}
            </p>

            {/* Key Options / Sub-steps */}
            <div className={`rounded-2xl ${colors.light} border ${colors.border} p-5 space-y-3`}>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 block mb-1">
                Key Considerations
              </span>
              {current.options.map((opt, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${colors.bar}`} />
                  <div>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{opt.label}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 ml-2">— {opt.note}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Portal Link */}
            {current.portal && (
              <a
                href={current.portal}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white transition-all duration-200 hover:opacity-90 hover:shadow-lg w-fit ${colors.step}`}
              >
                {current.portalLabel}
                <ExternalLink size={14} />
              </a>
            )}

            {/* Nav Arrows */}
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => setActiveStep((p) => Math.max(0, p - 1))}
                disabled={activeStep === 0}
                className="text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                ← Previous
              </button>
              <button
                onClick={(e) => {
                  toggleComplete(activeStep, e);
                  if (activeStep < entrySteps.length - 1) setActiveStep((p) => p + 1);
                }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all duration-200 hover:opacity-90 cursor-pointer ${colors.step}`}
              >
                {completedSteps.has(activeStep) ? "Mark Undone" : "Mark Done"}
                {activeStep < entrySteps.length - 1 && !completedSteps.has(activeStep) && (
                  <> & Next <ArrowRight size={14} /></>
                )}
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
