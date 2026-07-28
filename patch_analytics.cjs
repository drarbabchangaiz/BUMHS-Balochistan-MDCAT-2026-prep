const fs = require('fs');
const content = fs.readFileSync('src/components/AnalyticsView.tsx', 'utf-8');

const oldImport = `import React, { useState } from 'react';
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
  HelpCircle
} from 'lucide-react';`;

const newImport = `import React, { useState, useMemo } from 'react';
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
} from 'lucide-react';`;

let newContent = content.replace(oldImport, newImport);

const oldInterface = `interface AnalyticsViewProps {
  bookmarkedQuestions: Question[];
  onRemoveBookmark: (id: string) => void;
  testHistory: TestResult[];
  onRequestAIExplanation: (q: Question) => void;
}`;

const newInterface = `interface AnalyticsViewProps {
  bookmarkedQuestions: Question[];
  onRemoveBookmark: (id: string) => void;
  testHistory: TestResult[];
  onRequestAIExplanation: (q: Question) => void;
  questionPool: Question[];
}`;

newContent = newContent.replace(oldInterface, newInterface);

const oldProps = `export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  bookmarkedQuestions,
  onRemoveBookmark,
  testHistory,
  onRequestAIExplanation,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'bookmarks' | 'history'>('bookmarks');`;

const newProps = `export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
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
`;

newContent = newContent.replace(oldProps, newProps);

const oldBanner = `      {/* Top Banner */}
      <div className="bg-slate-950 text-white rounded-2xl p-6 shadow-md border border-red-900/40">`;

const newBanner = `      {/* Weak Topics Notification */}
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
      <div className="bg-slate-950 text-white rounded-2xl p-6 shadow-md border border-red-900/40">`;

newContent = newContent.replace(oldBanner, newBanner);

fs.writeFileSync('src/components/AnalyticsView.tsx', newContent);
console.log('AnalyticsView patched');
