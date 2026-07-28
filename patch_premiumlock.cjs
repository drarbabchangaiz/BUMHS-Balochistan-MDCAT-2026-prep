const fs = require('fs');
const content = fs.readFileSync('src/App.tsx', 'utf-8');

const oldLock = `  const PremiumLock = ({ children, featureName }: { children: React.ReactNode, featureName: string }) => {
    if (isSubscribed || student.isAdmin) return <>{children}</>;
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 text-center max-w-xl mx-auto shadow-xl space-y-4 my-8">
        <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h3 className="text-2xl font-black text-slate-900">{featureName} is Locked</h3>
        <p className="text-sm text-slate-600 font-medium">
          You need an active MDCAT subscription to access {featureName}. Subscribe now via Easypaisa to unlock premium mock tests, AI explanations, and performance analytics.
        </p>
        <div className="pt-4">
          <button
            onClick={() => setIsSubscriptionModalOpen(true)}
            className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-2xl text-sm shadow-xl transition-all"
          >
            Subscribe Now (Easypaisa)
          </button>
        </div>
      </div>
    );
  };`;

const newLock = `  const PremiumLock = ({ children, featureName }: { children: React.ReactNode, featureName: string }) => {
    if (isSubscribed || student.isAdmin) return <>{children}</>;
    return (
      <div className="relative group rounded-3xl overflow-hidden min-h-[400px]" onClickCapture={(e) => { e.preventDefault(); e.stopPropagation(); setIsSubscriptionModalOpen(true); }}>
        <div className="pointer-events-none opacity-30 select-none blur-[3px] transition-all h-full">
          {children}
        </div>
        
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center cursor-pointer bg-slate-900/5">
          <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 max-w-sm mx-auto shadow-2xl backdrop-blur-md border border-slate-700 transform transition-all group-hover:scale-105">
            <div className="text-5xl mb-4">🔒</div>
            <h3 className="text-xl font-black mb-2">{featureName} Locked</h3>
            <p className="text-sm font-medium text-slate-300 mb-6 leading-relaxed">
              This content is available only for subscribed students. Please purchase a subscription to unlock full access.
            </p>
            <button 
              className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
            >
              Subscribe Now
            </button>
          </div>
        </div>
      </div>
    );
  };`;

let newContent = content.replace(oldLock, newLock);

// Also wrap SyllabusExplorer and MnemonicsView
const oldSyllabus = `        {activeTab === 'syllabus' && (
          <SyllabusExplorer
            onPracticeUnit={handlePracticeUnit}
            onAskAITutor={handleAskAITutor}
          />
        )}`;

const newSyllabus = `        {activeTab === 'syllabus' && (
          <PremiumLock featureName="Syllabus Content">
            <SyllabusExplorer
              onPracticeUnit={handlePracticeUnit}
              onAskAITutor={handleAskAITutor}
            />
          </PremiumLock>
        )}`;

newContent = newContent.replace(oldSyllabus, newSyllabus);

const oldMnemonics = `{activeTab === 'mnemonics' && <MnemonicsView />}`;
const newMnemonics = `{activeTab === 'mnemonics' && (
          <PremiumLock featureName="Premium Resources">
            <MnemonicsView />
          </PremiumLock>
        )}`;

newContent = newContent.replace(oldMnemonics, newMnemonics);

fs.writeFileSync('src/App.tsx', newContent);
console.log('Successfully patched App.tsx');
