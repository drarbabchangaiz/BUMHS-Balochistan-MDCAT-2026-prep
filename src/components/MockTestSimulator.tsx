import React, { useState, useEffect } from 'react';
import { Question, Subject, TestResult } from '../types';
import { MDCAT_2025_WEIGHTAGE } from '../data/syllabus2025';
import { 
  Clock, 
  Award, 
  CheckCircle2, 
  XCircle, 
  Flag, 
  ChevronLeft, 
  ChevronRight, 
  RotateCcw, 
  BarChart2, 
  Sparkles, 
  AlertTriangle,
  Play,
  Grid
} from 'lucide-react';

interface MockTestSimulatorProps {
  questionBank: Question[];
  onSaveTestResult: (result: TestResult) => void;
  onRequestAIExplanation: (q: Question, userIndex?: number) => void;
}

export const MockTestSimulator: React.FC<MockTestSimulatorProps> = ({
  questionBank,
  onSaveTestResult,
  onRequestAIExplanation,
}) => {
  // Test Configuration State
  const [testMode, setTestMode] = useState<'full' | 'speed30' | 'speed50'>('full');
  const [isExamActive, setIsExamActive] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  // Exam Runtime State
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [timeRemaining, setTimeRemaining] = useState<number>(210 * 60); // 210 mins for full 200 MCQ test
  const [showPalette, setShowPalette] = useState<boolean>(false);
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [activeSubjectTab, setActiveSubjectTab] = useState<Subject | 'All'>('All');

  // Timer Effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isExamActive && !isFinished && timeRemaining > 0) {
      timer = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            handleFinishExam();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isExamActive, isFinished, timeRemaining]);

  // Start Exam
  const handleStartExam = () => {
    let selectedQs: Question[] = [];
    let durationSec = 210 * 60; // default 3.5 hrs

    if (testMode === 'full') {
      // Create 180 question mock adhering to requested BUMHS pattern:
      // Biology 81 (45%), Chemistry 45 (25%), Physics 36 (20%), English 9 (5%), Logical Reasoning 9 (5%)
      const bioQs = shuffleQuestions(questionBank.filter(q => q.subject === 'Biology')).slice(0, 81);
      const chemQs = shuffleQuestions(questionBank.filter(q => q.subject === 'Chemistry')).slice(0, 45);
      const phyQs = shuffleQuestions(questionBank.filter(q => q.subject === 'Physics')).slice(0, 36);
      const engQs = shuffleQuestions(questionBank.filter(q => q.subject === 'English')).slice(0, 9);
      const lrQs = shuffleQuestions(questionBank.filter(q => q.subject === 'Logical Reasoning')).slice(0, 9);

      selectedQs = [...bioQs, ...chemQs, ...phyQs, ...engQs, ...lrQs];
      // Pad if total pool is smaller than 180 by duplicating shuffled
      while (selectedQs.length < 180 && questionBank.length > 0) {
        selectedQs.push(...shuffleQuestions(questionBank).slice(0, 180 - selectedQs.length));
      }
      durationSec = 210 * 60; // 210 mins
    } else if (testMode === 'speed30') {
      selectedQs = shuffleQuestions(questionBank).slice(0, 30);
      durationSec = 30 * 60; // 30 mins
    } else {
      selectedQs = shuffleQuestions(questionBank).slice(0, 50);
      durationSec = 50 * 60; // 50 mins
    }

    // Ensure question IDs are unique for this test session
    selectedQs = selectedQs.map((q, idx) => ({ ...q, id: `test-q-${idx}-${q.id}` }));

    setActiveQuestions(selectedQs);
    setCurrentIndex(0);
    setUserAnswers({});
    setFlaggedIds([]);
    setTimeRemaining(durationSec);
    setIsExamActive(true);
    setIsFinished(false);
    setShowSubmitModal(false);
  };

  const handleFinishExam = () => {
    setIsExamActive(false);
    setIsFinished(true);
    setShowSubmitModal(false);

    // Calculate Scores
    let totalCorrect = 0;
    const subjectScores: Record<Subject, { correct: number; total: number }> = {
      Biology: { correct: 0, total: 0 },
      Chemistry: { correct: 0, total: 0 },
      Physics: { correct: 0, total: 0 },
      English: { correct: 0, total: 0 },
      'Logical Reasoning': { correct: 0, total: 0 },
    };

    activeQuestions.forEach((q) => {
      subjectScores[q.subject].total += 1;
      const userSel = userAnswers[q.id];
      if (userSel === q.correctIndex) {
        totalCorrect += 1;
        subjectScores[q.subject].correct += 1;
      }
    });

    const initialDuration = testMode === 'full' ? 210 * 60 : testMode === 'speed30' ? 30 * 60 : 50 * 60;
    const timeTaken = initialDuration - timeRemaining;

    const result: TestResult = {
      id: `res-${Date.now()}`,
      timestamp: Date.now(),
      title: testMode === 'full' ? 'BUMHS Full MDCAT 2026 Mock' : `MDCAT Speed Test (${activeQuestions.length} MCQs)`,
      score: totalCorrect,
      total: activeQuestions.length,
      timeTakenSeconds: timeTaken,
      subjectScores,
      userAnswers,
      mode: testMode === 'full' ? 'full-mock' : 'custom-practice'
    };

    onSaveTestResult(result);
  };

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) {
      return `${hrs}:${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const toggleFlag = (qId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  const currentQ = activeQuestions[currentIndex];

  // Filter questions for display if subject tab selected
  const displayedQuestionIndices = activeQuestions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => activeSubjectTab === 'All' || q.subject === activeSubjectTab);

  return (
    <div id="mock-test-container" className="space-y-6">
      {/* SCREEN 1: Setup Exam Launcher */}
      {!isExamActive && !isFinished && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2 border-b border-slate-100 pb-6">
            <div className="inline-flex items-center gap-2 bg-red-100 text-red-800 px-3.5 py-1.5 rounded-full text-xs font-black border border-red-200">
              <Award className="w-4 h-4 text-red-600" />
              BUMHS Quetta MDCAT 2026 Exam Standard
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              BUMHS MDCAT 2026 Full Mock Test Simulator
            </h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto">
              Simulate the authentic Bolan University of Medical & Health Sciences entrance exam with official PMDC 2026 syllabus weightage and timer.
            </p>
          </div>

          {/* Test Mode Selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              id="btn-mode-full"
              onClick={() => setTestMode('full')}
              className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                testMode === 'full'
                  ? 'bg-slate-950 text-white border-red-600 ring-2 ring-red-500/50 shadow-lg'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div>
                <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                  testMode === 'full' ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  Full BUMHS Exam
                </span>
                <h3 className="font-extrabold text-lg mt-3">180 MCQs Mock</h3>
                <p className={`text-xs mt-1 ${testMode === 'full' ? 'text-slate-300' : 'text-slate-500'}`}>
                  Biology 81 (45%), Chemistry 45 (25%), Physics 36 (20%), English 09 (5%), Logical 09 (5%).
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs font-bold pt-3 border-t border-slate-800">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-red-400" /> 3.5 Hours</span>
                <span className="text-red-400">Official Format</span>
              </div>
            </button>

            <button
              id="btn-mode-speed50"
              onClick={() => setTestMode('speed50')}
              className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                testMode === 'speed50'
                  ? 'bg-slate-950 text-white border-red-600 ring-2 ring-red-500/50 shadow-lg'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div>
                <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                  testMode === 'speed50' ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  Half Syllabus
                </span>
                <h3 className="font-extrabold text-lg mt-3">50 MCQs Speed Test</h3>
                <p className={`text-xs mt-1 ${testMode === 'speed50' ? 'text-slate-300' : 'text-slate-500'}`}>
                  Quick subject review test across all 5 subjects.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs font-bold pt-3 border-t border-slate-800">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-red-400" /> 50 Mins</span>
                <span>Fast Practice</span>
              </div>
            </button>

            <button
              id="btn-mode-speed30"
              onClick={() => setTestMode('speed30')}
              className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                testMode === 'speed30'
                  ? 'bg-slate-950 text-white border-red-600 ring-2 ring-red-500/50 shadow-lg'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div>
                <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                  testMode === 'speed30' ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  Sprint
                </span>
                <h3 className="font-extrabold text-lg mt-3">30 MCQs Quick Quiz</h3>
                <p className={`text-xs mt-1 ${testMode === 'speed30' ? 'text-slate-300' : 'text-slate-500'}`}>
                  Rapid fire practice for testing accuracy and speed.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs font-bold pt-3 border-t border-slate-800">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-red-400" /> 30 Mins</span>
                <span>Sprint Mode</span>
              </div>
            </button>
          </div>

          {/* Exam Instructions */}
          <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-2">
            <h4 className="font-bold text-slate-900 flex items-center gap-1.5 text-sm">
              <AlertTriangle className="w-4 h-4 text-red-600" /> BUMHS MDCAT Examination Rules
            </h4>
            <ul className="list-disc list-inside space-y-1 text-slate-600 font-medium">
              <li>Each question carries <strong>1 Mark</strong>. No negative marking is applied as per PMDC policy.</li>
              <li>Passing threshold for MBBS admission eligibility is <strong>55% (110 / 200)</strong>.</li>
              <li>Passing threshold for BDS admission eligibility is <strong>45% (90 / 200)</strong>.</li>
              <li>Use the Question Palette or Subject Tabs to jump freely between questions and flag tricky ones.</li>
            </ul>
          </div>

          <div className="text-center pt-2">
            <button
              id="btn-start-exam"
              onClick={handleStartExam}
              className="w-full sm:w-auto px-8 py-3.5 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl text-base shadow-xl transition-all flex items-center justify-center gap-2 mx-auto active:scale-95"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Start BUMHS MDCAT Exam Now</span>
            </button>
          </div>
        </div>
      )}

      {/* SCREEN 2: Live Active Exam Screen */}
      {isExamActive && currentQ && (
        <div className="space-y-4 max-w-5xl mx-auto">
          {/* Top Control Bar */}
          <div className="bg-slate-950 text-white rounded-2xl p-4 shadow-xl border border-red-950/60 sticky top-16 z-30 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="font-black text-base text-red-400">
                Q{currentIndex + 1} <span className="text-slate-500 text-xs font-normal">/ {activeQuestions.length}</span>
              </span>
              <span className="bg-slate-900 text-white border border-slate-800 text-xs font-extrabold px-2.5 py-1 rounded-md">
                {currentQ.subject}
              </span>
            </div>

            {/* Subject Jumps */}
            <div className="hidden md:flex items-center gap-1 overflow-x-auto text-xs font-semibold">
              <button
                onClick={() => setActiveSubjectTab('All')}
                className={`px-2.5 py-1 rounded-lg font-bold ${activeSubjectTab === 'All' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                All
              </button>
              {['Biology', 'Chemistry', 'Physics', 'English', 'Logical Reasoning'].map((subj) => (
                <button
                  key={subj}
                  onClick={() => setActiveSubjectTab(subj as Subject)}
                  className={`px-2.5 py-1 rounded-lg font-bold ${activeSubjectTab === subj ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  {subj.slice(0, 4)}
                </button>
              ))}
            </div>

            {/* Timer & Actions */}
            <div className="flex items-center gap-3">
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono font-bold text-sm ${
                timeRemaining < 600 ? 'bg-red-900 text-white border border-red-600 animate-pulse' : 'bg-slate-900 text-red-400 border border-slate-800'
              }`}>
                <Clock className="w-4 h-4" />
                <span>{formatTime(timeRemaining)}</span>
              </div>

              <button
                onClick={() => setShowPalette(!showPalette)}
                className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-lg text-xs font-semibold flex items-center gap-1"
                title="Toggle Question Palette"
              >
                <Grid className="w-4 h-4" />
                <span className="hidden sm:inline">Palette</span>
              </button>

              <button
                onClick={() => setShowSubmitModal(true)}
                className="bg-red-600 hover:bg-red-500 text-white px-3.5 py-1.5 rounded-lg font-extrabold text-xs transition-all shadow-md"
              >
                Submit Exam
              </button>
            </div>
          </div>

          {/* Question Palette Drawer (Collapsible) */}
          {showPalette && (
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-md">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">
                  Question Palette ({Object.keys(userAnswers).length} / {activeQuestions.length} Answered)
                </h4>
                <div className="flex items-center gap-3 text-xs font-bold">
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-red-600 rounded-full"></span> Answered</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-amber-400 rounded-full"></span> Flagged</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-slate-200 rounded-full"></span> Unanswered</span>
                </div>
              </div>

              <div className="grid grid-cols-8 sm:grid-cols-12 md:grid-cols-20 gap-1.5 max-h-48 overflow-y-auto p-1">
                {displayedQuestionIndices.map(({ q, idx }) => {
                  const isAns = userAnswers[q.id] !== undefined;
                  const isFlag = flaggedIds.includes(q.id);
                  const isCurrent = idx === currentIndex;

                  return (
                    <button
                      key={q.id}
                      onClick={() => {
                        setCurrentIndex(idx);
                        setShowPalette(false);
                      }}
                      className={`h-8 rounded-lg text-xs font-bold transition-all border ${
                        isCurrent
                          ? 'ring-2 ring-slate-950 font-black'
                          : ''
                      } ${
                        isAns
                          ? 'bg-red-600 text-white border-red-700'
                          : isFlag
                          ? 'bg-amber-400 text-slate-950 border-amber-500'
                          : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Question Display Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="text-xs font-bold text-slate-500 flex items-center gap-2">
                <span>Unit: {currentQ.unit}</span>
                <span>•</span>
                <span className="text-red-600">{currentQ.difficulty}</span>
              </div>

              <button
                onClick={() => toggleFlag(currentQ.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  flaggedIds.includes(currentQ.id)
                    ? 'bg-amber-100 text-amber-800 border border-amber-300'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>{flaggedIds.includes(currentQ.id) ? 'Flagged for Review' : 'Mark for Review'}</span>
              </button>
            </div>

            {/* Stem */}
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
              {currentQ.question}
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {currentQ.options.map((opt, optIdx) => {
                const isSelected = userAnswers[currentQ.id] === optIdx;
                const letter = String.fromCharCode(65 + optIdx);

                return (
                  <button
                    key={optIdx}
                    onClick={() => setUserAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }))}
                    className={`w-full p-4 rounded-xl border text-left transition-all flex items-start gap-3 text-sm font-semibold ${
                      isSelected
                        ? 'bg-slate-950 text-white border-red-600 shadow-md'
                        : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {letter}
                    </span>
                    <span className="flex-1 mt-0.5">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Question Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs disabled:opacity-40 transition-all"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>

              <button
                onClick={() => {
                  if (currentIndex < activeQuestions.length - 1) {
                    setCurrentIndex((prev) => prev + 1);
                  } else {
                    setShowSubmitModal(true);
                  }
                }}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-white font-bold text-xs shadow-md transition-all border border-slate-800"
              >
                <span>{currentIndex === activeQuestions.length - 1 ? 'Review & Submit' : 'Next Question'}</span>
                <ChevronRight className="w-4 h-4 text-red-400" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SCREEN 3: Result Summary Screen */}
      {isFinished && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm max-w-4xl mx-auto space-y-8">
          {/* Top Pass / Score Banner */}
          {(() => {
            let totalCorrect = 0;
            activeQuestions.forEach((q) => {
              if (userAnswers[q.id] === q.correctIndex) totalCorrect++;
            });
            const pct = Math.round((totalCorrect / activeQuestions.length) * 100);
            const isMBBS = pct >= 55;
            const isBDS = pct >= 45;

            return (
              <div className={`rounded-2xl p-6 text-white text-center space-y-3 ${
                isMBBS ? 'bg-gradient-to-br from-red-900 via-rose-950 to-slate-950 border border-red-800' : 'bg-gradient-to-br from-slate-900 to-black'
              }`}>
                <div className="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Official Result Analysis
                </div>
                <h2 className="text-3xl font-black">
                  Your Score: {totalCorrect} / {activeQuestions.length} ({pct}%)
                </h2>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <span className={`px-4 py-1.5 rounded-full font-bold text-xs shadow ${
                    isMBBS ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {isMBBS ? '✓ MBBS Admission Threshold Cleared (>=55%)' : 'MBBS Threshold (55%) Not Met'}
                  </span>
                  <span className={`px-4 py-1.5 rounded-full font-bold text-xs shadow ${
                    isBDS ? 'bg-rose-900 text-red-100' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {isBDS ? '✓ BDS Admission Threshold Cleared (>=45%)' : 'BDS Threshold (45%) Not Met'}
                  </span>
                </div>
              </div>
            );
          })()}

          {/* Subject Wise Performance */}
          <div className="space-y-4">
            <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2 border-b border-slate-100 pb-2">
              <BarChart2 className="w-5 h-5 text-red-600" /> Subject-wise Performance Breakdown
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MDCAT_2025_WEIGHTAGE.map((subj) => {
                const subQs = activeQuestions.filter((q) => q.subject === subj.subject);
                if (subQs.length === 0) return null;

                let subCorrect = 0;
                subQs.forEach((q) => {
                  if (userAnswers[q.id] === q.correctIndex) subCorrect++;
                });

                const subPct = Math.round((subCorrect / subQs.length) * 100);

                return (
                  <div key={subj.subject} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                      <span>{subj.subject}</span>
                      <span>{subCorrect} / {subQs.length} ({subPct}%)</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${
                          subPct >= 70 ? 'bg-red-600' : subPct >= 50 ? 'bg-slate-800' : 'bg-red-900'
                        }`}
                        style={{ width: `${subPct}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Question by Question Review */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-2">
              Detailed Question Review ({activeQuestions.length} MCQs)
            </h3>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
              {activeQuestions.map((q, qIdx) => {
                const userSel = userAnswers[q.id];
                const isCorrect = userSel === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className={`p-5 rounded-xl border ${
                      isCorrect ? 'bg-emerald-50/20 border-emerald-300' : 'bg-red-50/30 border-red-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
                      <span>Q{qIdx + 1} • {q.subject}</span>
                      <span className={isCorrect ? 'text-emerald-700 font-extrabold' : 'text-red-700 font-extrabold'}>
                        {isCorrect ? '✓ Correct (+1 Mark)' : '✗ Incorrect (0 Mark)'}
                      </span>
                    </div>

                    <h4 className="font-bold text-slate-900 text-sm mb-3">{q.question}</h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs mb-3">
                      {q.options.map((opt, oIdx) => {
                        const isThisCorrect = oIdx === q.correctIndex;
                        const isThisUserSel = userSel === oIdx;

                        return (
                          <div
                            key={oIdx}
                            className={`p-2.5 rounded-lg border font-medium ${
                              isThisCorrect
                                ? 'bg-emerald-100 text-emerald-950 border-emerald-500 font-bold'
                                : isThisUserSel && !isCorrect
                                ? 'bg-red-100 text-red-950 border-red-400 font-bold'
                                : 'bg-white text-slate-600 border-slate-200 opacity-60'
                            }`}
                          >
                            {String.fromCharCode(65 + oIdx)}) {opt}
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200/60">
                      <p className="text-slate-600 italic">Solution: {q.explanation}</p>
                      <button
                        onClick={() => onRequestAIExplanation(q, userSel)}
                        className="px-2.5 py-1 bg-red-50 hover:bg-red-100 text-red-900 rounded font-bold transition-all shrink-0 flex items-center gap-1 text-[11px] border border-red-200"
                      >
                        <Sparkles className="w-3 h-3 text-red-600" /> Deep AI Analysis
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-center pt-4 border-t border-slate-100">
            <button
              onClick={() => {
                setIsFinished(false);
                setIsExamActive(false);
              }}
              className="px-6 py-3 bg-slate-950 hover:bg-slate-900 text-white font-bold rounded-xl text-sm transition-all border border-slate-800"
            >
              Take Another Mock Test
            </button>
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4 border border-slate-200">
            <h3 className="text-lg font-black text-slate-900">Are you sure you want to submit your exam?</h3>
            <div className="bg-slate-50 p-4 rounded-xl space-y-2 text-xs text-slate-700 border border-slate-200">
              <div className="flex justify-between">
                <span>Total Questions:</span>
                <strong className="text-slate-900">{activeQuestions.length}</strong>
              </div>
              <div className="flex justify-between">
                <span>Answered Questions:</span>
                <strong className="text-red-600">{Object.keys(userAnswers).length}</strong>
              </div>
              <div className="flex justify-between">
                <span>Unanswered Questions:</span>
                <strong className="text-slate-700">{activeQuestions.length - Object.keys(userAnswers).length}</strong>
              </div>
              <div className="flex justify-between">
                <span>Flagged for Review:</span>
                <strong className="text-amber-600">{flaggedIds.length}</strong>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 py-2.5 border border-slate-200 rounded-xl font-bold text-xs text-slate-700 hover:bg-slate-50"
              >
                Continue Exam
              </button>
              <button
                onClick={handleFinishExam}
                className="flex-1 py-2.5 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl text-xs shadow-md transition-all"
              >
                Confirm & Submit Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Array Shuffle Utility
function shuffleQuestions(array: Question[]): Question[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
