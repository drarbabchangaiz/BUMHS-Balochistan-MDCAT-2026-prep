const fs = require('fs');
const content = fs.readFileSync('src/components/SyllabusExplorer.tsx', 'utf-8');

// We will add the lock icon on subjects if not subscribed.
const newContent = content.replace(
  `              onClick={() => {
                setSelectedSubject(item.subject);
                setExpandedUnitNum(1);
              }}`,
  `              onClick={() => {
                if (!isSubscribed) {
                  onShowSubscription?.();
                  return;
                }
                setSelectedSubject(item.subject);
                setExpandedUnitNum(1);
              }}`
).replace(
  `              <div className="mt-3">
                <h3 className="font-extrabold text-base">{item.subject}</h3>`,
  `              <div className="mt-3">
                <h3 className="font-extrabold text-base flex items-center gap-1">
                  {!isSubscribed && <Lock className="w-3 h-3" />} {item.subject}
                </h3>`
);
fs.writeFileSync('src/components/SyllabusExplorer.tsx', newContent);
