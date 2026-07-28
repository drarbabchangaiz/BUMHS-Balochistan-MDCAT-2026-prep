const fs = require('fs');
const content = fs.readFileSync('src/components/SyllabusExplorer.tsx', 'utf-8');

const newContent = content.replace(
  `                  {!isSubscribed && <Lock className="w-3 h-3" />} {item.subject}
                </h3>`,
  `                  {!isSubscribed && <Lock className="w-3 h-3" />} {item.subject}
                </h3>
                {!isSubscribed && <span className="inline-block mt-1 bg-slate-200/50 text-slate-500 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">Subscription Required</span>}`
);
fs.writeFileSync('src/components/SyllabusExplorer.tsx', newContent);
