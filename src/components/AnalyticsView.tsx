import React, { useState, useMemo } from 'react';
import { Question, TestResult } from '../types';
import { 
  Bookmark, 
  Trash2, 
  Sparkles, 
  BookOpen, 
  Award, 
  Clock, 
  BarChart3, 
  TrendingUp, 
  CheckCircle,
  HelpCircle,
  AlertCircle
} from 'lucide-react';

interface AnalyticsViewProps {
  bookmarkedQuestions: Question[];
  onRemoveBookmark: (id: string) => void;
  testHistory: TestResult[];
  onRequestAIExplanation: (q: Question) => void;
  questionPool: Question[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  bookmarkedQuestions,
  onRemoveBookmark,
  testHistory,
  onRequestAIExplanation,
  questionPool,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'bookmarks' | 'history'>('bookmarks');

  const weakTopics = useMemo(() => {
    const stats: Record<string, { correct: number, total: number, subject: string }> = {};
    const questionMap = new Map(questionPool.map(q => [q.id, q]));

    testHistory.forEach(test => {
      if (test.userAnswers) {
        Object.entries(test.userAnswers).forEach(([qId, selectedIdx]) => {
          const q = questionMap.get(qId);
          if (q) {
            const topic = q.unit;
            if (!stats[topic]) stats[topic] = { correct: 0, total: 0, subject: q.subject };
            stats[topic].total += 1;
            if (selectedIdx === q.correctIndex) {
              stats[topic].correct += 1;
            }
          }
        });
      }
    });

    return Object.entries(stats)
      .filter(([_, data]) => data.total >= 2 && (data.correct / data.total) < 0.5)
      .map(([topic, data]) => ({ 
         topic, 
         subject: data.subject,
         accuracy: Math.round((data.correct / data.total) * 100) 
      }))
      .sort((a, b) => a.accuracy - b.accuracy);
  }, [testHistory, questionPool]);

  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div id="analytics-view-container" className="space-y-6">
      {/* Weak Topics Notification */}
      {weakTopics.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="p-3 bg-orange-100 rounded-xl text-orange-600 shrink-0">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-orange-900">Attention Needed</h3>
              <p className="text-sm text-orange-800 mt-1 mb-4 leading-relaxed max-w-3xl">
                Based on your past tests, you scored below 50% in the following topics. We highly recommend revisiting these chapters to improve your score.
              </p>
              <div className="flex flex-wrap gap-2">
                {weakTopics.map((wt, i) => (
                  <div key={i} className="bg-white border border-orange-200 text-orange-800 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm flex items-center gap-2">
                    <span className="opacity-70">{wt.subject}:</span>
                    <span>{wt.topic}</span>
                    <span className="bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded text-[10px]">{wt.accuracy}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Top Banner */}
      <div className="bg-slate-950 text-white rounded-2xl p-6 shadow-md border border-red-900/40">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 bg-red-500/20 text-red-300 border border-red-500/30 px-3 py-1 rounded-full text-xs font-bold mb-2">
              <BarChart3 className="w-3.5 h-3.5" />
              Personal Performance Dashboard
            </div>
            <h2 className="text-2xl font-black tracking-tight">
              Bookmarks, Flashcards & Mock Test Analytics
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Review saved tricky MCQs and track your BUMHS entrance test readiness over time.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveSubTab('bookmarks')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeSubTab === 'bookmarks'
                  ? 'bg-red-600 text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Saved Bookmarks ({bookmarkedQuestions.length})
            </button>
            <button
              onClick={() => setActiveSubTab('history')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeSubTab === 'history'
                  ? 'bg-red-600 text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Test History ({testHistory.length})
            </button>
          </div>
        </div>
      </div>

      {/* SUBTAB 1: Saved Bookmarks */}
      {activeSubTab === 'bookmarks' && (
        <div className="space-y-4">
          {bookmarkedQuestions.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
              <Bookmark className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800">No bookmarked questions yet</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                While practicing in BUMHS Past Papers or Mock Tests, click the bookmark icon on any tricky question to save it here for flashcard revision.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {bookmarkedQuestions.map((q, idx) => {
                const isRevealed = revealedIds[q.id];

                return (
                  <div
                    key={q.id}
                    className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4 hover:border-slate-300 transition-all"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-extrabold text-slate-400">#{idx + 1}</span>
                        <span className="font-bold bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md">
                          {q.subject}
                        </span>
                        <span className="text-slate-500">Unit: {q.unit}</span>
                      </div>

                      <button
                        onClick={() => onRemoveBookmark(q.id)}
                        className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-all text-xs flex items-center gap-1 font-semibold"
                        title="Remove from bookmarks"
                      >
                        <Trash2 className="w-4 h-4" /> Remove
                      </button>
                    </div>

                    <h3 className="font-bold text-slate-900 text-base">{q.question}</h3>

                    {/* Options list */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {q.options.map((opt, oIdx) => {
                        const isCorrectOpt = oIdx === q.correctIndex;
                        return (
                          <div
                            key={oIdx}
                            className={`p-3 rounded-xl border transition-all ${
                              isRevealed && isCorrectOpt
                                ? 'bg-red-50 border-red-500 text-red-950 font-bold'
                                : 'bg-slate-50 border-slate-200 text-slate-700'
                            }`}
                          >
                            {String.fromCharCode(65 + oIdx)}) {opt}
                          </div>
                        );
                      })}
                    </div>

                    {/* Actions Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
                      <button
                        onClick={() => toggleReveal(q.id)}
                        className="px-3.5 py-2 bg-slate-950 hover:bg-slate-900 text-white font-bold rounded-lg transition-all border border-slate-800"
                      >
                        {isRevealed ? 'Hide Answer' : 'Reveal Correct Answer'}
                      </button>

                      <button
                        onClick={() => onRequestAIExplanation(q)}
                        className="px-3.5 py-2 bg-red-50 hover:bg-red-100 text-red-900 font-bold rounded-lg border border-red-200 flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-red-600" /> AI Deep Explanation
                      </button>
                    </div>

                    {isRevealed && (
                      <div className="p-4 rounded-xl bg-slate-950 text-slate-100 text-xs leading-relaxed space-y-1 border border-slate-800">
                        <div className="font-bold text-red-400">
                          ✓ Correct: Option {String.fromCharCode(65 + q.correctIndex)} — {q.options[q.correctIndex]}
                        </div>
                        <p className="text-slate-300">{q.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* SUBTAB 2: Mock Test History */}
      {activeSubTab === 'history' && (
        <div className="space-y-4">
          {testHistory.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
              <Award className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800">No mock tests completed yet</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Head over to the "Full Mock Test" tab to take your first BUMHS exam simulation and view detailed metrics here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {testHistory.map((res) => {
                const pct = Math.round((res.score / res.total) * 100);
                const isMBBS = pct >= 55;

                return (
                  <div
                    key={res.id}
                    className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 mb-1">
                        <span>{new Date(res.timestamp).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>Time: {Math.round(res.timeTakenSeconds / 60)} Mins</span>
                      </div>
                      <h3 className="font-extrabold text-slate-900 text-lg">{res.title}</h3>
                      <div className="flex items-center gap-3 text-xs mt-2">
                        <span className={`px-2.5 py-0.5 rounded-full font-bold ${
                          isMBBS ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {isMBBS ? '✓ MBBS Qualified' : 'Below 55% Threshold'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-slate-100 pt-3 md:pt-0 md:pl-6">
                      <div className="text-right">
                        <span className="text-2xl font-black text-slate-900">{res.score} / {res.total}</span>
                        <span className="block text-xs font-bold text-red-600">{pct}% Score</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
