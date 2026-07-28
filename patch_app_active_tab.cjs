const fs = require('fs');
const content = fs.readFileSync('src/App.tsx', 'utf-8');

const oldNav = `<Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        bookmarkedCount={bookmarkedIds.length}`;

const newNav = `      {/* Subscription Required Popup */}
      {!isSubscribed && !student?.isAdmin && activeTab !== 'syllabus' && activeTab !== 'admin' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl p-8 text-center space-y-6">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto border border-slate-200">
              <span className="text-4xl">🔒</span>
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 mb-2">Subscription Required</h2>
              <p className="text-slate-600 font-medium">
                Your account does not have an active subscription. Subscribe now to unlock all subjects, MCQs, mock tests, revision notes, AI features, and the complete MDCAT preparation platform.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => setIsSubscriptionModalOpen(true)}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-xl shadow-lg transition-all"
              >
                Subscribe Now
              </button>
              <button
                onClick={() => setActiveTab('syllabus')}
                className="w-full py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          if (tab !== 'syllabus' && tab !== 'admin' && !isSubscribed && !student?.isAdmin) {
             setActiveTab(tab); // This will trigger the popup to show, because activeTab will change and the popup checks activeTab
          } else {
             setActiveTab(tab);
          }
        }}
        bookmarkedCount={bookmarkedIds.length}`;

const patched = content.replace(oldNav, newNav);
fs.writeFileSync('src/App.tsx', patched);
console.log('App Navbar set active tab patched');
