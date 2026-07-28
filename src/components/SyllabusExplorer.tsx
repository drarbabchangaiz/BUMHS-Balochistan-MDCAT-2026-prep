import React, { useState } from 'react';
import { Subject } from '../types';
import { SYLLABUS_2025_UNITS, MDCAT_2025_WEIGHTAGE } from '../data/syllabus2025';
import { BookOpen, CheckCircle2, ChevronRight, Sparkles, Bot, Layers, Target } from 'lucide-react';

interface SyllabusExplorerProps {
  onPracticeUnit: (subject: Subject, unitTitle: string) => void;
  onAskAITutor: (subject: Subject, unitTitle: string) => void;
  isSubscribed?: boolean;
  onShowSubscription?: () => void;
}

import { Lock } from 'lucide-react';
export const SyllabusExplorer: React.FC<SyllabusExplorerProps> = ({
  onPracticeUnit,
  onAskAITutor,
  isSubscribed,
  onShowSubscription
}) => {
  const [selectedSubject, setSelectedSubject] = useState<Subject>('Biology');
  const [expandedUnitNum, setExpandedUnitNum] = useState<number | null>(1);

  const currentUnits = SYLLABUS_2025_UNITS.filter(u => u.subject === selectedSubject);
  const currentSubjectInfo = MDCAT_2025_WEIGHTAGE.find(w => w.subject === selectedSubject);

  return (
    <div id="syllabus-explorer-container" className="space-y-6">
      {/* Title & PMDC Overview Card - Red & Black Theme */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 px-3 py-1 rounded-full text-xs font-extrabold mb-2 border border-red-200">
              <Target className="w-3.5 h-3.5 text-red-600" />
              PMDC Official Uniform Curriculum 2026
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Balochistan MDCAT 2026 Syllabus Explorer
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Complete unit-wise breakdown aligned with Balochistan Textbook Board & BUMHS Quetta past paper patterns.
            </p>
          </div>
          
          <div className="flex items-center gap-3 bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-white">
            <div className="text-center px-3 border-r border-slate-800">
              <span className="text-xs text-slate-400 font-medium block">Total MCQs</span>
              <span className="text-xl font-black text-white">200</span>
            </div>
            <div className="text-center px-3 border-r border-slate-800">
              <span className="text-xs text-slate-400 font-medium block">Time Allowed</span>
              <span className="text-xl font-black text-red-400">3.5 Hrs</span>
            </div>
            <div className="text-center px-3">
              <span className="text-xs text-slate-400 font-medium block">MBBS Pass %</span>
              <span className="text-xl font-black text-red-500">55%</span>
            </div>
          </div>
        </div>

        {/* Subject Weightage Breakdown Bar */}
        <div className="mt-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-extrabold text-slate-800">
            <span>MDCAT 2026 Subject Weightage Distribution</span>
            <span className="text-slate-500 font-normal">Total 180 Questions (No Negative Marking)</span>
          </div>
          <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex shadow-inner">
            <div className="bg-red-600 h-full" style={{ width: '45%' }} title="Biology 45% (81 MCQs)"></div>
            <div className="bg-slate-800 h-full" style={{ width: '25%' }} title="Chemistry 25% (45 MCQs)"></div>
            <div className="bg-rose-600 h-full" style={{ width: '20%' }} title="Physics 20% (36 MCQs)"></div>
            <div className="bg-slate-700 h-full" style={{ width: '5%' }} title="English 5% (09 MCQs)"></div>
            <div className="bg-red-900 h-full" style={{ width: '5%' }} title="Logical Reasoning 5% (09 MCQs)"></div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <span className="flex items-center gap-1.5 font-bold text-red-700"><span className="w-2.5 h-2.5 rounded-full bg-red-600"></span> Bio: 81 MCQs (45%)</span>
            <span className="flex items-center gap-1.5 font-bold text-slate-800"><span className="w-2.5 h-2.5 rounded-full bg-slate-800"></span> Chem: 45 MCQs (25%)</span>
            <span className="flex items-center gap-1.5 font-bold text-rose-700"><span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span> Phy: 36 MCQs (20%)</span>
            <span className="flex items-center gap-1.5 font-bold text-slate-700"><span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span> Eng: 09 MCQs (5%)</span>
            <span className="flex items-center gap-1.5 font-bold text-red-900"><span className="w-2.5 h-2.5 rounded-full bg-red-900"></span> LR: 09 MCQs (5%)</span>
          </div>
        </div>
      </div>

      {/* Subject Navigation Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {MDCAT_2025_WEIGHTAGE.map((item) => {
          const isSelected = selectedSubject === item.subject;
          return (
            <button
              key={item.subject}
              id={`btn-subject-${item.subject}`}
              onClick={() => {
                if (!isSubscribed) {
                  onShowSubscription?.();
                  return;
                }
                setSelectedSubject(item.subject);
                setExpandedUnitNum(1);
              }}
              className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between ${
                isSelected
                  ? 'bg-slate-950 text-white border-red-600 shadow-lg shadow-red-950/20 ring-2 ring-red-500/50'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                  isSelected ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  {item.percentage}%
                </span>
                <span className="text-xs text-slate-400">{item.mcqCount} MCQs</span>
              </div>
              <div className="mt-3">
                <h3 className="font-extrabold text-base flex items-center gap-1">
                  {!isSubscribed && <Lock className="w-3 h-3" />} {item.subject}
                </h3>
                {!isSubscribed && <span className="inline-block mt-1 bg-slate-200/50 text-slate-500 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">Subscription Required</span>}
                <p className={`text-xs mt-0.5 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                  {SYLLABUS_2025_UNITS.filter(u => u.subject === item.subject).length} Units
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Units List for Selected Subject */}
      {!isSubscribed ? (
        <div className="bg-white rounded-2xl p-12 border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center border border-slate-200">
            <Lock className="w-8 h-8 text-slate-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Chapters Locked</h3>
            <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
              You need an active subscription to view chapter details, practice MCQs, and access AI tutoring.
            </p>
          </div>
          <button
            onClick={() => onShowSubscription?.()}
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow transition-all mt-2"
          >
            Unlock Content
          </button>
        </div>
      ) : (
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-red-600" />
              {selectedSubject} Syllabus Units ({currentUnits.length})
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Weightage: {currentSubjectInfo?.percentage}% ({currentSubjectInfo?.mcqCount} MCQs in Exam)
            </p>
          </div>
          <div className="text-xs text-slate-500 font-semibold bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
            Balochistan Textbook Board Reference Included
          </div>
        </div>

        <div className="space-y-3">
          {currentUnits.map((unit) => {
            const isExpanded = expandedUnitNum === unit.unitNumber;
            return (
              <div
                key={unit.unitNumber}
                className={`rounded-xl border transition-all ${
                  isExpanded ? 'border-red-500 bg-red-50/20 shadow-sm' : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                {/* Unit Header Bar */}
                <div
                  className="p-4 flex items-center justify-between gap-4 cursor-pointer"
                  onClick={() => {
                    if (!isSubscribed) {
                      onShowSubscription?.();
                      return;
                    }
                    setExpandedUnitNum(isExpanded ? null : unit.unitNumber);
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-red-100 text-red-800 font-extrabold text-sm flex items-center justify-center shrink-0 border border-red-200">
                      U{unit.unitNumber}
                    </span>
                    <div>
                      <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
                        {!isSubscribed && <Lock className="w-3 h-3 text-slate-400" />} 
                        {unit.title}
                        {!isSubscribed && <span className="bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded text-[10px] font-bold">Subscription Required</span>}
                      </h4>
                      <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                        <span>~{unit.mcqCount} Exam MCQs</span>
                        <span>•</span>
                        <span>Weightage: {unit.weightagePct}</span>
                        <span>•</span>
                        <span>{unit.topics.length} Key Topics</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${isExpanded ? 'rotate-90 text-red-600' : ''}`} />
                  </div>
                </div>

                {/* Expanded Unit Topics & Action Buttons */}
                {isExpanded && (
                  <div className="px-5 pb-5 pt-2 border-t border-slate-200/80 space-y-4">
                    <div>
                      <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Official PMDC 2026 Learning Topics
                      </h5>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-700">
                        {unit.topics.map((topic, tidx) => (
                          <li key={tidx} className="flex items-start gap-2 bg-white p-2.5 rounded-lg border border-slate-200">
                            <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        id={`btn-practice-unit-${unit.unitNumber}`}
                        onClick={() => {
                          if (!isSubscribed) {
                            onShowSubscription?.();
                            return;
                          }
                          onPracticeUnit(unit.subject, unit.title);
                        }}
                        className="flex items-center gap-2 bg-slate-950 hover:bg-slate-900 text-white px-4 py-2 rounded-xl font-bold text-xs shadow-md transition-all border border-slate-800"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-red-400" />
                        <span>Practice Unit MCQs</span>
                      </button>

                      <button
                        id={`btn-ask-tutor-unit-${unit.unitNumber}`}
                        onClick={() => {
                          if (!isSubscribed) {
                            onShowSubscription?.();
                            return;
                          }
                          onAskAITutor(unit.subject, unit.title);
                        }}
                        className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-900 px-4 py-2 rounded-xl font-bold text-xs transition-all border border-red-300"
                      >
                        <Bot className="w-3.5 h-3.5 text-red-700" />
                        <span>Ask AI BUMHS Tutor</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      )}
    </div>
  );
};
