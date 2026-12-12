import React from "react";
import type { Question, QuestionSet } from "../data/defaultQuestions";
import { formatAnswerContent } from "../utils/formatAnswer";
import { ArrowLeft, Check, ChevronLeft, ChevronRight, BookOpen } from "lucide-react";

interface QuestionDetailsPageProps {
  question: Question;
  serialNumber: number;
  sets: QuestionSet[];
  onBack: () => void;
  onToggleRevised: (id: string) => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export const QuestionDetailsPage: React.FC<QuestionDetailsPageProps> = ({
  question,
  serialNumber,
  sets,
  onBack,
  onToggleRevised,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) => {
  const activeSetName = sets.find((s) => s.id === question.setId)?.name || "General";

  return (
    <div className="animate-fadeIn flex flex-col gap-5">
      {/* Top navigation bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Questions
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={onPrev}
            disabled={!hasPrev}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <button
            onClick={onNext}
            disabled={!hasNext}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main details card */}
      <article className="glass-panel border border-slate-200 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm">
        {/* Metadata & Revised Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-200/50 dark:border-slate-700/50">
              #{serialNumber}
            </span>
            <span className="text-xs font-bold bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200/40 dark:border-brand-900/40 px-2.5 py-1 rounded-lg">
              {activeSetName}
            </span>
          </div>

          <button
            onClick={() => onToggleRevised(question.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
              question.isRevised
                ? "bg-emerald-500 text-white border-emerald-500 shadow-sm hover:bg-emerald-600"
                : "bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-400"
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            {question.isRevised ? "Revised" : "Mark as Revised"}
          </button>
        </div>

        {/* Question */}
        <h1 className="text-xl sm:text-2xl font-extrabold font-heading text-slate-900 dark:text-slate-50 leading-snug mb-6">
          {question.text}
        </h1>

        {/* Full Answer */}
        <div className="bg-slate-50/70 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-800/80 rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent-600 dark:text-accent-400 mb-3">
            <BookOpen className="w-4 h-4" />
            Detailed Answer
          </div>
          <div className="prose prose-slate dark:prose-invert max-w-none text-base leading-relaxed">
            {formatAnswerContent(question.answer)}
          </div>
        </div>
      </article>
    </div>
  );
};
