const fs = require('fs');
const content = fs.readFileSync('src/App.tsx', 'utf-8');

const oldLock = `  const PremiumLock = ({ children, featureName }: { children: React.ReactNode, featureName: string }) => {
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

const newLock = `  const PremiumLock = ({ children, featureName }: { children: React.ReactNode, featureName: string }) => {
    if (isSubscribed || student?.isAdmin) return <>{children}</>;
    return null; // The global popup handles the UI for unauthorized access
  };`;

fs.writeFileSync('src/App.tsx', content.replace(oldLock, newLock));
console.log('PremiumLock patched');
