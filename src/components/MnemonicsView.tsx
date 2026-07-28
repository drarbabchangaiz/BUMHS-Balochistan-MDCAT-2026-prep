import React, { useState } from 'react';
import { HIGH_YIELD_MNEMONICS } from '../data/highYieldNotes';
import { Subject } from '../types';
import { Lightbulb, BookOpen, Copy, Check, Sparkles, Zap, Filter } from 'lucide-react';

export const MnemonicsView: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredMnemonics = HIGH_YIELD_MNEMONICS.filter(
    (m) => selectedSubject === 'All' || m.subject === selectedSubject
  );

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div id="mnemonics-view-container" className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-950 text-white rounded-2xl p-6 shadow-md border border-red-900/40">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 bg-red-500/20 text-red-300 border border-red-500/30 px-3 py-1 rounded-full text-xs font-bold mb-2">
              <Lightbulb className="w-3.5 h-3.5" />
              High-Yield Revision & Memory Tricks
            </div>
            <h2 className="text-2xl font-black tracking-tight">
              Balochistan MDCAT 2025 Mnemonics & Formulas
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Curated memory devices, physics shortcuts, and organic chemistry reaction tricks for fast revision before BUMHS exam.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {['All', 'Biology', 'Chemistry', 'Physics', 'English'].map((subj) => (
              <button
                key={subj}
                onClick={() => setSelectedSubject(subj)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedSubject === subj
                    ? 'bg-red-600 text-white shadow'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredMnemonics.map((m) => (
          <div
            key={m.id}
            className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4 hover:border-slate-300 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md">
                  {m.subject} • {m.topic}
                </span>

                <button
                  onClick={() => handleCopy(m.id, `${m.title}: ${m.mnemonic} - ${m.explanation}`)}
                  className="p-1.5 rounded-lg bg-slate-50 text-slate-400 hover:text-slate-700 transition-all text-xs"
                  title="Copy Mnemonic"
                >
                  {copiedId === m.id ? <Check className="w-4 h-4 text-red-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <h3 className="font-extrabold text-slate-900 text-base">{m.title}</h3>

              {/* Mnemonic Highlight Box */}
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-950 font-black text-xs sm:text-sm tracking-wide">
                🔥 {m.mnemonic}
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{m.explanation}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-400 font-medium italic flex items-center justify-between">
              <span>Ref: {m.textbookRef || 'Balochistan Textbook Board'}</span>
              <span className="text-red-600 font-bold">MDCAT High-Yield</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
