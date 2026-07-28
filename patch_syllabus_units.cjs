const fs = require('fs');
const content = fs.readFileSync('src/components/SyllabusExplorer.tsx', 'utf-8');

const newContent = content.replace(
  `                  onClick={() => setExpandedUnitNum(isExpanded ? null : unit.unitNumber)}`,
  `                  onClick={() => {
                    if (!isSubscribed) {
                      onShowSubscription?.();
                      return;
                    }
                    setExpandedUnitNum(isExpanded ? null : unit.unitNumber);
                  }}`
).replace(
  `                      <h4 className="font-bold text-slate-900 text-base">{unit.title}</h4>`,
  `                      <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
                        {!isSubscribed && <Lock className="w-3 h-3 text-slate-400" />} 
                        {unit.title}
                        {!isSubscribed && <span className="bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded text-[10px] font-bold">Subscription Required</span>}
                      </h4>`
);
fs.writeFileSync('src/components/SyllabusExplorer.tsx', newContent);
