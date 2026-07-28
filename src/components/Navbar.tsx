import React from 'react';
import { 
  BookOpen, 
  FileText, 
  Award, 
  Bot, 
  Lightbulb, 
  BarChart3, 
  Sparkles,
  GraduationCap,
  User,
  ShieldCheck,
  CreditCard,
  Lock,
  LogOut
} from 'lucide-react';
import { StudentProfile } from '../types';

export type TabType = 'syllabus' | 'past-papers' | 'mock-test' | 'ai-tutor' | 'mnemonics' | 'analytics' | 'admin';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  bookmarkedCount: number;
  solvedCount: number;
  onOpenAIGenerator: () => void;
  student: StudentProfile | null;
  onOpenAuth: () => void;
  onLogout?: () => void;
  onOpenSubscription?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  bookmarkedCount,
  solvedCount,
  onOpenAIGenerator,
  student,
  onOpenAuth,
  onLogout,
  onOpenSubscription,
}) => {
  const navItems: { id: TabType; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'syllabus', label: 'Syllabus 2026', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'past-papers', label: 'BUMHS Past Papers', icon: <FileText className="w-4 h-4" />, badge: 'BUMHS' },
    { id: 'mock-test', label: 'Full Mock Test', icon: <Award className="w-4 h-4" />, badge: '180 MCQs' },
    { id: 'ai-tutor', label: 'AI MDCAT Tutor', icon: <Bot className="w-4 h-4" /> },
    { id: 'mnemonics', label: 'High-Yield Notes', icon: <Lightbulb className="w-4 h-4" /> },
    { id: 'analytics', label: 'Bookmarks & Progress', icon: <BarChart3 className="w-4 h-4" /> },
    ...(student?.isAdmin ? [{ id: 'admin' as TabType, label: 'Admin Control Center', icon: <ShieldCheck className="w-4 h-4 text-amber-400" />, badge: 'Admin' }] : [])
  ];

  return (
    <header id="main-navbar" className="bg-slate-950 text-white border-b border-red-950/60 sticky top-0 z-40 shadow-xl">
      {/* Top Banner for Balochistan MDCAT Aspirants */}
      <div className="bg-gradient-to-r from-red-950 via-slate-950 to-red-950 text-red-100 px-4 py-2 text-xs sm:text-sm font-medium flex flex-wrap items-center justify-between gap-2 border-b border-red-900/40">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-red-400 shrink-0" />
          <span>
            <strong className="text-white">BUMHS Balochistan MDCAT 2026 Portal</strong> — Aligned with PMDC Uniform Curriculum 2026
          </span>
        </div>

        {/* Student Profile Controls */}
        <div className="flex items-center gap-2 text-xs font-semibold">
          {student ? (
            <div className="flex items-center gap-1.5">
              {!student.isAdmin && onOpenSubscription && (
                <button
                  onClick={onOpenSubscription}
                  className="hidden sm:flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1 rounded-xl border border-emerald-500 transition-all text-xs mr-2"
                  title="Upgrade Subscription"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Upgrade</span>
                </button>
              )}
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 px-3 py-1 rounded-xl border border-slate-800 transition-all text-xs"
                title="Manage Account Profile"
              >
                {student.isAdmin ? (
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                ) : (
                  <User className="w-3.5 h-3.5 text-red-400" />
                )}
                <span className="font-bold text-white max-w-[120px] truncate">{student.realName}</span>
                <span className="text-[10px] text-red-300">({student.isAdmin ? 'Admin' : student.district})</span>
              </button>

              {onLogout && (
                <button
                  onClick={onLogout}
                  className="flex items-center gap-1 bg-slate-900 hover:bg-red-950 hover:text-red-300 text-slate-400 p-1.5 rounded-xl border border-slate-800 transition-all text-xs"
                  title="Sign Out / Switch Portal"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded-xl font-black transition-all text-xs shadow"
            >
              <User className="w-3.5 h-3.5" />
              <span>Login / Register Portal</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('syllabus')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 via-red-700 to-rose-800 flex items-center justify-center font-black text-white shadow-lg shadow-red-900/40 text-xl border border-red-500/30">
            B
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-white flex items-center gap-2">
              BUMHS MDCAT 2026 <span className="text-xs font-bold bg-red-950 text-red-400 border border-red-800 px-2.5 py-0.5 rounded-full">Quetta</span>
            </h1>
            <p className="text-xs text-slate-400">Bolan University of Medical & Health Sciences Exam Prep</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Solved & Bookmarked Pill */}
          <div className="hidden sm:flex items-center gap-3 text-xs bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
            <span>Solved: <strong className="text-red-400">{solvedCount}</strong></span>
            <span className="text-slate-700">|</span>
            <span>Saved: <strong className="text-red-400">{bookmarkedCount}</strong></span>
          </div>

          {/* Action Button: AI Question Generator */}
          <button
            id="btn-open-ai-gen"
            onClick={onOpenAIGenerator}
            className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white px-4 py-2 rounded-xl font-bold text-xs sm:text-sm shadow-lg shadow-red-950/50 transition-all border border-red-400/30 active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-red-200 animate-pulse" />
            <span>Generate AI MCQs</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-1 overflow-x-auto scrollbar-none border-t border-slate-900 pt-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const isSubscribed = student?.subscriptionStatus === 'active';
          const isLocked = !isSubscribed && !student?.isAdmin && item.id !== 'syllabus' && item.id !== 'admin';
          return (
            <button
              key={item.id}
              id={`nav-tab-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 px-3.5 py-2.5 rounded-t-xl text-xs sm:text-sm font-extrabold transition-all whitespace-nowrap border-b-2 ${
                isActive
                  ? 'bg-slate-900 text-red-400 border-red-500 shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border-transparent'
              }`}
            >
              <div className="flex items-center gap-2">
                {isLocked ? <Lock className="w-4 h-4 text-slate-500" /> : item.icon}
                <span>{item.label}</span>
              </div>
              {item.icon}
              <span>{item.label}</span>
              {isLocked ? (
                <span className="bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">
                  Subscription Required
                </span>
              ) : item.badge && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-black ${
                  isActive ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </header>
  );
};
