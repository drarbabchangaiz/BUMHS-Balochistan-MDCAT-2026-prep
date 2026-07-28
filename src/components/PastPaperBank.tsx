import React, { useState } from 'react';
import { Question, Subject, Difficulty } from '../types';
import { 
  Search, 
  Filter, 
  CheckCircle, 
  XCircle, 
  Bookmark, 
  BookmarkCheck, 
  Sparkles, 
  BookOpen, 
  HelpCircle,
  RefreshCw,
  Award
} from 'lucide-react';

interface PastPaperBankProps {
  questions: Question[];
  bookmarkedIds: string[];
  onToggleBookmark: (questionId: string) => void;
  onQuestionAnswered: (questionId: string, isCorrect: boolean) => void;
  onRequestAIExplanation: (q: Question, userIndex?: number) => void;
}

export const PastPaperBank: React.FC<PastPaperBankProps> = ({
  questions,
  bookmarkedIds,
  onToggleBookmark,
  onQuestionAnswered,
  onRequestAIExplanation,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Local state for user answers in the past paper bank view
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [revealedExpl, setRevealedExpl] = useState<Record<string, boolean>>({});

  const filteredQuestions = questions.filter((q) => {
    if (selectedSubject !== 'All' && q.subject !== selectedSubject) return false;
    if (selectedYear !== 'All' && q.pastPaperYear !== selectedYear) return false;
    if (selectedDifficulty !== 'All' && q.difficulty !== selectedDifficulty) return false;
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const matchQuestion = q.question.toLowerCase().includes(query);
      const matchUnit = q.unit.toLowerCase().includes(query);
      const matchOptions = q.options.some((opt) => opt.toLowerCase().includes(query));
      if (!matchQuestion && !matchUnit && !matchOptions) return false;
    }
    return true;
  });

  const handleSelectOption = (q: Question, optionIdx: number) => {
    if (userAnswers[q.id] !== undefined) return; // already answered
    const isCorrect = optionIdx === q.correctIndex;
    setUserAnswers((prev) => ({ ...prev, [q.id]: optionIdx }));
    onQuestionAnswered(q.id, isCorrect);
  };

  const toggleExplanation = (qId: string) => {
    setRevealedExpl((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const resetFilters = () => {
    setSelectedSubject('All');
    setSelectedYear('All');
    setSelectedDifficulty('All');
    setSearchQuery('');
  };

  return (
    <div id="past-paper-bank-container" className="space-y-6">
      {/* Header Banner - Red & Black Theme */}
      <div className="bg-slate-950 text-white rounded-2xl p-6 shadow-lg border border-red-950/60">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 bg-red-950 text-red-400 border border-red-800 px-3 py-1 rounded-full text-xs font-black mb-2">
              <Award className="w-3.5 h-3.5 text-red-500" />
              Authentic BUMHS Quetta & PMDC Past Papers
            </div>
            <h2 className="text-2xl font-black tracking-tight text-white">
              BUMHS Past Paper Questions Bank
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Practice real questions from Bolan University of Medical & Health Sciences (2020-2025) and PMDC 2026 Model papers with Balochistan textbook references.
            </p>
          </div>

          <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 text-xs flex items-center gap-4">
            <div>
              <span className="text-slate-400 block font-medium">Available MCQs</span>
              <span className="text-lg font-black text-white">{questions.length}</span>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <span className="text-slate-400 block font-medium">Filtered</span>
              <span className="text-lg font-black text-red-400">{filteredQuestions.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            id="input-past-paper-search"
            type="text"
            placeholder="Search questions by keyword, topic, or option..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-white text-slate-900 font-medium"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Subject Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
            <select
              id="select-filter-subject"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="All">All Subjects (Bio, Chem, Phy, Eng, LR)</option>
              <option value="Biology">Biology</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Physics">Physics</option>
              <option value="English">English</option>
              <option value="Logical Reasoning">Logical Reasoning</option>
            </select>
          </div>

          {/* Past Paper Year Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Past Paper / Model Year</label>
            <select
              id="select-filter-year"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="All">All Years</option>
              <option value="BUMHS 2025">BUMHS 2025 Quetta</option>
              <option value="BUMHS 2024">BUMHS 2024 Quetta</option>
              <option value="BUMHS 2023">BUMHS 2023 Quetta</option>
              <option value="PMDC 2026 Model">PMDC 2026 Model Paper</option>
            </select>
          </div>

          {/* Difficulty Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Difficulty Level</label>
            <select
              id="select-filter-difficulty"
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="BUMHS Hard">BUMHS Hard</option>
              <option value="Conceptual">Conceptual</option>
            </select>
          </div>
        </div>

        {(selectedSubject !== 'All' || selectedYear !== 'All' || selectedDifficulty !== 'All' || searchQuery !== '') && (
          <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
            <span className="text-slate-500">Showing {filteredQuestions.length} of {questions.length} questions</span>
            <button
              onClick={resetFilters}
              className="text-red-600 font-bold hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Questions List */}
      {filteredQuestions.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
          <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No questions match your filter criteria</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Try resetting your search query or choosing "All" in the subject/year filters.
          </p>
          <button
            onClick={resetFilters}
            className="mt-4 px-4 py-2 bg-slate-950 text-white rounded-xl text-xs font-bold hover:bg-slate-900"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q, qIndex) => {
            const isBookmarked = bookmarkedIds.includes(q.id);
            const userSelected = userAnswers[q.id];
            const isAnswered = userSelected !== undefined;
            const isCorrect = userSelected === q.correctIndex;
            const showExpl = revealedExpl[q.id];

            return (
              <div
                key={q.id}
                id={`mcq-card-${q.id}`}
                className={`bg-white rounded-2xl p-6 border transition-all ${
                  isAnswered
                    ? isCorrect
                      ? 'border-emerald-500 bg-emerald-50/10 shadow-sm'
                      : 'border-red-400 bg-red-50/10 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                {/* Meta tags header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-extrabold text-slate-400">#{qIndex + 1}</span>
                    <span className="font-extrabold bg-slate-950 text-white px-2.5 py-1 rounded-md">
                      {q.subject}
                    </span>
                    <span className="text-slate-500 font-medium">Unit: {q.unit}</span>
                    {q.pastPaperYear && (
                      <span className="bg-red-100 text-red-800 font-extrabold px-2.5 py-0.5 rounded text-[11px] border border-red-200">
                        {q.pastPaperYear}
                      </span>
                    )}
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                      q.difficulty === 'BUMHS Hard' ? 'bg-red-900 text-white' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {q.difficulty}
                    </span>
                  </div>

                  <button
                    id={`btn-bookmark-${q.id}`}
                    onClick={() => onToggleBookmark(q.id)}
                    className={`p-2 rounded-lg transition-all ${
                      isBookmarked
                        ? 'bg-red-100 text-red-800 font-bold border border-red-300'
                        : 'bg-slate-100 text-slate-400 hover:text-slate-700'
                    }`}
                    title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Question'}
                  >
                    {isBookmarked ? <BookmarkCheck className="w-4 h-4 text-red-600" /> : <Bookmark className="w-4 h-4" />}
                  </button>
                </div>

                {/* Question Stem */}
                <h3 className="font-extrabold text-slate-900 text-base leading-snug mb-4">
                  {q.question}
                </h3>

                {/* Options Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                  {q.options.map((opt, optIndex) => {
                    const isThisOptionSelected = userSelected === optIndex;
                    const isThisCorrectOption = optIndex === q.correctIndex;

                    let optionStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 hover:border-slate-300';
                    let badgeLetter = String.fromCharCode(65 + optIndex);

                    if (isAnswered) {
                      if (isThisCorrectOption) {
                        optionStyle = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold shadow-sm';
                      } else if (isThisOptionSelected && !isCorrect) {
                        optionStyle = 'bg-red-100 border-red-400 text-red-950 font-semibold';
                      } else {
                        optionStyle = 'bg-slate-50 border-slate-100 text-slate-400 opacity-60';
                      }
                    }

                    return (
                      <button
                        key={optIndex}
                        id={`opt-btn-${q.id}-${optIndex}`}
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(q, optIndex)}
                        className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-start gap-3 font-medium ${optionStyle}`}
                      >
                        <span className={`w-6 h-6 rounded-lg font-black text-xs flex items-center justify-center shrink-0 ${
                          isAnswered && isThisCorrectOption
                            ? 'bg-emerald-600 text-white'
                            : isAnswered && isThisOptionSelected && !isCorrect
                            ? 'bg-red-600 text-white'
                            : 'bg-slate-200 text-slate-700'
                        }`}>
                          {badgeLetter}
                        </span>
                        <span className="flex-1 mt-0.5">{opt}</span>
                        {isAnswered && isThisCorrectOption && (
                          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        )}
                        {isAnswered && isThisOptionSelected && !isCorrect && (
                          <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Bottom Action Row: Textbook Ref & Explanations */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
                  <div className="text-slate-500 font-medium italic flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                    <span>{q.textbookRef || 'Balochistan Textbook Board'}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      id={`btn-expl-${q.id}`}
                      onClick={() => toggleExplanation(q.id)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-all text-xs"
                    >
                      {showExpl ? 'Hide Explanation' : 'View Quick Solution'}
                    </button>

                    <button
                      id={`btn-ai-expl-${q.id}`}
                      onClick={() => onRequestAIExplanation(q, userSelected)}
                      className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-900 font-bold transition-all border border-red-200 flex items-center gap-1.5 text-xs"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-red-600" />
                      <span>AI Deep Explanation</span>
                    </button>
                  </div>
                </div>

                {/* Inline Quick Explanation Box */}
                {showExpl && (
                  <div className="mt-4 p-4 rounded-xl bg-slate-950 text-slate-100 text-xs leading-relaxed space-y-2 border border-slate-800">
                    <div className="font-bold text-red-400 flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4 text-emerald-400" /> Correct Answer: Option {String.fromCharCode(65 + q.correctIndex)} — {q.options[q.correctIndex]}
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
  );
};
