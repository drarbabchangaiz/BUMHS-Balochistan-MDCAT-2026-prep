import React, { useState, useEffect } from 'react';
import { Navbar, TabType } from './components/Navbar';
import { SyllabusExplorer } from './components/SyllabusExplorer';
import { PastPaperBank } from './components/PastPaperBank';
import { MockTestSimulator } from './components/MockTestSimulator';
import { AITutor } from './components/AITutor';
import { MnemonicsView } from './components/MnemonicsView';
import { AnalyticsView } from './components/AnalyticsView';
import { AdminPortal } from './components/AdminPortal';
import { AIGeneratorModal } from './components/AIGeneratorModal';
import { AIExplanationModal } from './components/AIExplanationModal';
import { StudentAuthModal } from './components/StudentAuthModal';
import { SecretAdminModal } from './components/SecretAdminModal';
import { AuthPortalView } from './components/AuthPortalView';
import { SubscriptionModal } from './components/SubscriptionModal';
import { WelcomeView } from './components/WelcomeView';

import { Question, Subject, TestResult, StudentProfile } from './types';
import { BUMHS_PAST_QUESTIONS } from './data/bumhsPastQuestions';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('syllabus');

  // Student Profile State & Roster DB
  const [student, setStudent] = useState<StudentProfile | null>(() => {
    const saved = localStorage.getItem('bumhs_current_student');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing student profile:', e);
      }
    }
    // Default to unauthenticated student
    return null;
  });

  const [studentsDb, setStudentsDb] = useState<StudentProfile[]>(() => {
    const saved = localStorage.getItem('bumhs_students_db');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        console.error('Error parsing students db:', e);
      }
    }
    // Initial sample student dataset including aspirants from Balochistan districts
    return [
      {
        id: 'admin-001',
        realName: 'Faculty Admin',
        email: 'drarbabchangaiz@gmail.com',
        contactNumber: '03178097274',
        district: 'Quetta',
        category: 'Fresher',
        subscriptionStatus: 'active',
        isAdmin: true,
        isVerified: true,
        createdAt: Date.now() - 86400000 * 30,
        testAttemptsCount: 15,
        solvedMcqCount: 200
      },
      {
        id: 'std-101',
        realName: 'Muhammad Baloch',
        email: 'm.baloch@gmail.com',
        contactNumber: '03337891234',
        district: 'Khuzdar',
        category: 'Fresher',
        subscriptionStatus: 'active',
        isVerified: true,
        easypaisaTrxId: '10928374651',
        trxSubmittedAt: Date.now() - 86400000 * 2,
        createdAt: Date.now() - 86400000 * 5,
        testAttemptsCount: 4,
        solvedMcqCount: 85
      },
      {
        id: 'std-102',
        realName: 'Fatima Bugti',
        email: 'fatima.bugti@gmail.com',
        contactNumber: '03129876543',
        district: 'Turbat (Kech)',
        category: 'Repeater',
        subscriptionStatus: 'pending',
        isVerified: true,
        easypaisaTrxId: '98712345601',
        trxSubmittedAt: Date.now() - 3600000 * 4,
        createdAt: Date.now() - 86400000 * 3,
        testAttemptsCount: 2,
        solvedMcqCount: 45
      },
      {
        id: 'std-103',
        realName: 'Zubair Luni',
        email: 'zubair.luni@gmail.com',
        contactNumber: '03451239876',
        district: 'Loralai',
        category: 'Fresher',
        subscriptionStatus: 'trial',
        isVerified: false,
        createdAt: Date.now() - 86400000,
        testAttemptsCount: 1,
        solvedMcqCount: 20
      }
    ];
  });

  // Local storage state for user bookmarks, question bank, test history, and solved count
  const [questionPool, setQuestionPool] = useState<Question[]>(() => {
    const saved = localStorage.getItem('bumhs_question_pool');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        console.error('Error parsing question pool:', e);
      }
    }
    return BUMHS_PAST_QUESTIONS;
  });

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('bumhs_bookmarked_ids');
    return saved ? JSON.parse(saved) : ['bumhs-bio-01', 'bumhs-chem-07', 'bumhs-phy-01'];
  });

  const [solvedIds, setSolvedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('bumhs_solved_ids');
    return saved ? JSON.parse(saved) : [];
  });

  const [testHistory, setTestHistory] = useState<TestResult[]>(() => {
    const saved = localStorage.getItem('bumhs_test_history');
    return saved ? JSON.parse(saved) : [];
  });

  // Modal States
  const [isAIGenModalOpen, setIsAIGenModalOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isSecretAdminModalOpen, setIsSecretAdminModalOpen] = useState<boolean>(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState<boolean>(false);
  const [isLockedPopupOpen, setIsLockedPopupOpen] = useState<boolean>(false);
  const [hasSeenWelcome, setHasSeenWelcome] = useState<boolean>(false);
  const [selectedExplQuestion, setSelectedExplQuestion] = useState<Question | null>(null);
  const [selectedExplUserIndex, setSelectedExplUserIndex] = useState<number | undefined>(undefined);

  // Focus Context for AI Tutor
  const [tutorSubjectFocus, setTutorSubjectFocus] = useState<Subject>('Biology');
  const [tutorTopicFocus, setTutorTopicFocus] = useState<string>('General MDCAT 2026');

  // Private Admin Route Listener (#secure-admin-portal-9X4P2 or #admin)
  useEffect(() => {
    const handleHashCheck = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes('secure-admin-portal') || hash === '#admin') {
        if (student?.isAdmin) {
          setActiveTab('admin');
        } else {
          setIsSecretAdminModalOpen(true);
        }
      }
    };

    handleHashCheck();
    window.addEventListener('hashchange', handleHashCheck);
    return () => window.removeEventListener('hashchange', handleHashCheck);
  }, [student]);

  // Persistence Effects
  useEffect(() => {
    if (student) {
      localStorage.setItem('bumhs_current_student', JSON.stringify(student));
    } else {
      localStorage.removeItem('bumhs_current_student');
    }
  }, [student]);

  // Check for subscription expiry
  useEffect(() => {
    if (student && student.subscriptionStatus === 'active' && student.expiryDate) {
      if (Date.now() > student.expiryDate) {
        const updated = { ...student, subscriptionStatus: 'expired' };
        setStudent(updated);
        setStudentsDb(prev => prev.map(s => s.id === updated.id ? updated : s));
        setIsSubscriptionModalOpen(true);
        alert('Your subscription has expired. Please renew to continue accessing premium content.');
      }
    }
  }, [student]);

  useEffect(() => {
    localStorage.setItem('bumhs_students_db', JSON.stringify(studentsDb));
  }, [studentsDb]);

  useEffect(() => {
    localStorage.setItem('bumhs_question_pool', JSON.stringify(questionPool));
  }, [questionPool]);

  useEffect(() => {
    localStorage.setItem('bumhs_bookmarked_ids', JSON.stringify(bookmarkedIds));
  }, [bookmarkedIds]);

  useEffect(() => {
    localStorage.setItem('bumhs_solved_ids', JSON.stringify(solvedIds));
  }, [solvedIds]);

  useEffect(() => {
    localStorage.setItem('bumhs_test_history', JSON.stringify(testHistory));
  }, [testHistory]);

  // Handlers for Student
  const handleSaveStudentProfile = (newProfile: StudentProfile) => {
    setStudent(newProfile);

    // Update inside studentsDb list
    setStudentsDb(prev => {
      const idx = prev.findIndex(s => s.id === newProfile.id || s.email === newProfile.email);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = newProfile;
        return copy;
      }
      return [newProfile, ...prev];
    });
  };

  const handleLogout = () => {
    setStudent(null);
    setIsAuthModalOpen(false);
    setHasSeenWelcome(false);
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleQuestionAnswered = (id: string, isCorrect: boolean) => {
    if (!solvedIds.includes(id)) {
      setSolvedIds((prev) => [...prev, id]);
    }
  };

  const handlePracticeUnit = (subject: Subject, unitTitle: string) => {
    setActiveTab('past-papers');
  };

  const handleAskAITutor = (subject: Subject, unitTitle: string) => {
    setTutorSubjectFocus(subject);
    setTutorTopicFocus(unitTitle);
    setActiveTab('ai-tutor');
  };

  const handleQuestionsGenerated = (newMCQs: Question[]) => {
    setQuestionPool((prev) => [...newMCQs, ...prev]);
    setActiveTab('past-papers');
  };

  const handleAddCustomQuestion = (newQ: Question) => {
    setQuestionPool((prev) => [newQ, ...prev]);
  };

  const handleRequestAIExplanation = (q: Question, userIndex?: number) => {
    setSelectedExplQuestion(q);
    setSelectedExplUserIndex(userIndex);
  };

  const handleSaveTestResult = (result: TestResult) => {
    setTestHistory((prev) => [result, ...prev]);
  };

  const bookmarkedQuestions = questionPool.filter((q) => bookmarkedIds.includes(q.id));

  // If no user is logged in, show the Two-Portal Login Landing Screen
  if (!student) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col">
        <AuthPortalView
          onAdminAuthenticated={(adminProfile) => {
            handleSaveStudentProfile(adminProfile);
            setActiveTab('admin');
          }}
          onStudentAuthenticated={(studentProfile) => {
            handleSaveStudentProfile(studentProfile);
            setActiveTab('syllabus');
            setHasSeenWelcome(false);
          }}
          onStudentRegistered={(studentProfile) => {
            setStudentsDb(prev => [studentProfile, ...prev]);
          }}
          studentsDb={studentsDb}
        />
      </div>
    );
  }

  const handleContinueFromWelcome = () => {
    setHasSeenWelcome(true);
    setIsSubscriptionModalOpen(true);
  };

  if (!hasSeenWelcome && !student.isAdmin && student.subscriptionStatus !== 'active') {
    return <WelcomeView onContinue={handleContinueFromWelcome} />;
  }

  const isSubscribed = student.subscriptionStatus === 'active';

  const PremiumLock = ({ children, featureName }: { children: React.ReactNode, featureName: string }) => {
    if (isSubscribed || student?.isAdmin) return <>{children}</>;
    return null; // The global popup handles the UI for unauthorized access
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans antialiased selection:bg-red-600 selection:text-white">
      {/* Top Navbar */}
            {/* Subscription Required Popup */}
      {(!isSubscribed && !student?.isAdmin && activeTab !== 'syllabus' && activeTab !== 'admin') || isLockedPopupOpen ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl p-8 text-center space-y-6">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto border border-slate-200">
              <span className="text-4xl">🔒</span>
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 mb-2">Subscription Required</h2>
              <p className="text-slate-600 font-medium leading-relaxed">
                This content is available only for subscribed students. Purchase a subscription to unlock the complete MDCAT preparation platform.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  setIsLockedPopupOpen(false);
                  setActiveTab('syllabus');
                  setIsSubscriptionModalOpen(true);
                }}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-xl shadow-lg transition-all"
              >
                Subscribe Now
              </button>
              <button
                onClick={() => {
                  setIsLockedPopupOpen(false);
                  setActiveTab('syllabus');
                }}
                className="w-full py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          if (tab !== 'syllabus' && tab !== 'admin' && !isSubscribed && !student?.isAdmin) {
             setActiveTab(tab); // This will trigger the popup to show, because activeTab will change and the popup checks activeTab
          } else {
             setActiveTab(tab);
          }
        }}
        bookmarkedCount={bookmarkedIds.length}
        solvedCount={solvedIds.length}
        onOpenAIGenerator={() => {
          if (isSubscribed || student?.isAdmin) setIsAIGenModalOpen(true);
          else setIsLockedPopupOpen(true);
        }}
        student={student}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenSubscription={() => setIsSubscriptionModalOpen(true)}
        onLogout={() => {
          setStudent(null);
          localStorage.removeItem('bumhs_mdcat_student_v1');
          setHasSeenWelcome(false);
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {!isSubscribed && !student.isAdmin && (
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute -right-10 -top-10 opacity-10 pointer-events-none">
              <svg width="200" height="200" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div className="relative z-10 text-center sm:text-left space-y-2">
              <h2 className="text-2xl font-black">Upgrade to Premium</h2>
              <p className="text-emerald-50 font-medium max-w-xl">
                Unlock full BUMHS mock tests, AI Tutor explanations, and advanced performance analytics with an active subscription.
              </p>
            </div>
            <button
              onClick={() => setIsSubscriptionModalOpen(true)}
              className="relative z-10 px-8 py-4 bg-white text-emerald-700 hover:bg-emerald-50 font-extrabold rounded-2xl text-sm shadow-xl transition-all whitespace-nowrap active:scale-95"
            >
              Subscribe Now
            </button>
          </div>
        )}

        {activeTab === 'syllabus' && (
          <SyllabusExplorer
            onPracticeUnit={handlePracticeUnit}
            onAskAITutor={handleAskAITutor}
            isSubscribed={isSubscribed || student?.isAdmin}
            onShowSubscription={() => setIsLockedPopupOpen(true)}
          />
        )}

        {activeTab === 'past-papers' && (
          <PremiumLock featureName="Past Paper Bank">
            <PastPaperBank
              questions={questionPool}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={handleToggleBookmark}
              onQuestionAnswered={handleQuestionAnswered}
              onRequestAIExplanation={handleRequestAIExplanation}
            />
          </PremiumLock>
        )}

        {activeTab === 'mock-test' && (
          <PremiumLock featureName="Mock Tests">
            <MockTestSimulator
              questionBank={questionPool}
              onSaveTestResult={handleSaveTestResult}
              onRequestAIExplanation={handleRequestAIExplanation}
            />
          </PremiumLock>
        )}

        {activeTab === 'ai-tutor' && (
          <PremiumLock featureName="AI Tutor">
            <AITutor
              initialSubject={tutorSubjectFocus}
              initialTopic={tutorTopicFocus}
            />
          </PremiumLock>
        )}

        {activeTab === 'mnemonics' && (
          <PremiumLock featureName="Premium Resources">
            <MnemonicsView />
          </PremiumLock>
        )}

        {activeTab === 'analytics' && (
          <PremiumLock featureName="Analytics">
            <AnalyticsView
              bookmarkedQuestions={bookmarkedQuestions}
              onRemoveBookmark={handleToggleBookmark}
              testHistory={testHistory}
              onRequestAIExplanation={handleRequestAIExplanation}
              questionPool={questionPool}
            />
          </PremiumLock>
        )}

        {activeTab === 'admin' && (
          student?.isAdmin ? (
            <AdminPortal
              students={studentsDb}
              onUpdateStudents={setStudentsDb}
              questionPool={questionPool}
              onAddQuestion={handleAddCustomQuestion}
            />
          ) : (
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 text-center max-w-xl mx-auto shadow-xl space-y-4 my-8">
              <div className="w-16 h-16 rounded-3xl bg-red-100 text-red-600 flex items-center justify-center mx-auto text-2xl font-black">
                403
              </div>
              <h3 className="text-2xl font-black text-slate-900">403 Forbidden: Admin Access Only</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                This area is strictly restricted to the Portal Administrator. Students and candidates do not have permission to view or manage database records.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => setActiveTab('syllabus')}
                  className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-extrabold rounded-2xl text-xs shadow-lg transition-all"
                >
                  Return to Student Dashboard
                </button>
              </div>
            </div>
          )
        )}
      </main>

      {/* Modals */}
      <SecretAdminModal
        isOpen={isSecretAdminModalOpen}
        onClose={() => setIsSecretAdminModalOpen(false)}
        onAdminAuthenticated={(adminProfile) => {
          handleSaveStudentProfile(adminProfile);
          setActiveTab('admin');
        }}
      />

      <StudentAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        currentStudent={student}
        onSaveProfile={handleSaveStudentProfile}
        onLogout={handleLogout}
      />

      <AIGeneratorModal
        isOpen={isAIGenModalOpen}
        onClose={() => setIsAIGenModalOpen(false)}
        onQuestionsGenerated={handleQuestionsGenerated}
      />

      <SubscriptionModal
        isOpen={isSubscriptionModalOpen}
        onClose={() => setIsSubscriptionModalOpen(false)}
        student={student}
        onSubscriptionActivated={handleSaveStudentProfile}
        onRequestOpenRegister={() => setIsAuthModalOpen(true)}
      />

      <AIExplanationModal
        question={selectedExplQuestion}
        userSelectedIndex={selectedExplUserIndex}
        onClose={() => setSelectedExplQuestion(null)}
      />

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 text-xs py-8 border-t border-red-950/60 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-extrabold text-white text-sm">BUMHS Balochistan MDCAT 2026 Portal</p>
            <p className="text-[11px] text-slate-400 mt-1">
              Strictly following PMDC Uniform Curriculum MDCAT 2026 & Balochistan Textbook Board Standards.
            </p>
          </div>
          <div className="text-right text-[11px] space-y-1">
            <p className="text-slate-400">Designed for aspirants of BUMHS Quetta, GMC Turbat, LMC Loralai & BMC.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
