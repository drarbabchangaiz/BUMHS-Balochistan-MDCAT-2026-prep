const fs = require('fs');
const content = fs.readFileSync('src/components/SyllabusExplorer.tsx', 'utf-8');

const newContent = content.replace(
  `      {/* Units List for Selected Subject */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">`,
  `      {/* Units List for Selected Subject */}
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
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">`
).replace(
  `      </div>
    </div>
  );
};`,
  `      </div>
      )}
    </div>
  );
};`
);
fs.writeFileSync('src/components/SyllabusExplorer.tsx', newContent);
