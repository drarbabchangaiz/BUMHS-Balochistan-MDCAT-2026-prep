const fs = require('fs');
const content = fs.readFileSync('src/App.tsx', 'utf-8');

const oldLock = `  const PremiumLock = ({ children, featureName }: { children: React.ReactNode, featureName: string }) => {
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

const newLock = `  const PremiumLock = ({ children, featureName }: { children: React.ReactNode, featureName: string }) => {
    if (isSubscribed || student.isAdmin) return <>{children}</>;
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-sm space-y-6 my-12 border border-slate-200">
        <div className="w-24 h-24 rounded-full bg-slate-50 flex items-center justify-center mx-auto border border-slate-200 shadow-inner">
          <div className="text-5xl">🔒</div>
        </div>
        <h3 className="text-3xl font-black text-slate-900">Subscription Required</h3>
        <p className="text-lg text-slate-600 font-medium leading-relaxed max-w-lg mx-auto">
          Your account does not have an active subscription. Subscribe now to unlock all subjects, MCQs, mock tests, revision notes, AI features, and the complete MDCAT preparation platform.
        </p>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setIsSubscriptionModalOpen(true)}
            className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-xl shadow-lg transition-all"
          >
            Subscribe Now
          </button>
          <button
            onClick={() => setActiveTab('syllabus')}
            className="w-full sm:w-auto px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all border border-slate-300"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  };`;

let newContent = content.replace(oldLock, newLock);

const oldSyllabus = `        {activeTab === 'syllabus' && (
          <PremiumLock featureName="Syllabus Content">
            <SyllabusExplorer
              onPracticeUnit={handlePracticeUnit}
              onAskAITutor={handleAskAITutor}
            />
          </PremiumLock>
        )}`;

const newSyllabus = `        {activeTab === 'syllabus' && (
          <SyllabusExplorer
            onPracticeUnit={handlePracticeUnit}
            onAskAITutor={handleAskAITutor}
            isSubscribed={isSubscribed || student.isAdmin}
            onShowSubscription={() => setIsSubscriptionModalOpen(true)}
          />
        )}`;

newContent = newContent.replace(oldSyllabus, newSyllabus);
fs.writeFileSync('src/App.tsx', newContent);
console.log('App.tsx patched');
