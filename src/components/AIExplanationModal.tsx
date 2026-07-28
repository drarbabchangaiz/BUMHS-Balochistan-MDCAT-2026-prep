import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import { Sparkles, X, CheckCircle, Bot, BookOpen, RefreshCw } from 'lucide-react';

interface AIExplanationModalProps {
  question: Question | null;
  userSelectedIndex?: number;
  onClose: () => void;
}

export const AIExplanationModal: React.FC<AIExplanationModalProps> = ({
  question,
  userSelectedIndex,
  onClose,
}) => {
  const [explanationText, setExplanationText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!question) return;

    const fetchExplanation = async () => {
      setIsLoading(true);
      setErrorMsg(null);
      setExplanationText('');

      try {
        const stdRaw = localStorage.getItem('bumhs_current_student');
        const std = stdRaw ? JSON.parse(stdRaw) : null;
        const response = await fetch('/api/explain-mcq', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            question: question.question,
            options: question.options,
            correctIndex: question.correctIndex,
            userSelectedIndex,
            subject: question.subject,
            unit: question.unit,
            subscriptionStatus: std?.subscriptionStatus,
            isAdmin: std?.isAdmin
          }),
        });

        const data = await response.json();
        if (data.success && data.explanation) {
          setExplanationText(data.explanation);
        } else {
          throw new Error(data.error || 'Failed to generate explanation');
        }
      } catch (err: any) {
        console.error('Error fetching AI explanation:', err);
        setErrorMsg(err.message || 'Server error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    fetchExplanation();
  }, [question, userSelectedIndex]);

  if (!question) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="bg-slate-950 text-white p-5 flex items-center justify-between border-b border-red-900/40 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-red-600 text-white flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">BUMHS AI Deep MCQ Explanation</h3>
              <p className="text-xs text-red-400">{question.subject} • {question.unit}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {/* Question Stem Box */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs sm:text-sm">
            <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Question Stem</span>
            <h4 className="font-bold text-slate-900">{question.question}</h4>
            <div className="font-bold text-red-600 flex items-center gap-1 text-xs pt-1">
              <CheckCircle className="w-3.5 h-3.5" /> Correct Answer: Option {String.fromCharCode(65 + question.correctIndex)} — {question.options[question.correctIndex]}
            </div>
          </div>

          {/* AI Explanation Output */}
          {isLoading && (
            <div className="p-8 text-center space-y-3 bg-slate-50 rounded-xl border border-slate-200">
              <RefreshCw className="w-8 h-8 text-red-600 animate-spin mx-auto" />
              <p className="text-xs font-bold text-slate-700">Generating step-by-step conceptual solution from BUMHS Faculty AI...</p>
            </div>
          )}

          {errorMsg && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs">
              <p className="font-bold">Error loading explanation:</p>
              <p className="mt-1">{errorMsg}</p>
            </div>
          )}

          {!isLoading && explanationText && (
            <div className="p-5 rounded-xl bg-slate-950 text-slate-100 text-xs sm:text-sm leading-relaxed space-y-3 font-mono whitespace-pre-line border border-slate-800">
              {explanationText}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 shrink-0 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-md transition-all"
          >
            Close Explanation
          </button>
        </div>
      </div>
    </div>
  );
};
