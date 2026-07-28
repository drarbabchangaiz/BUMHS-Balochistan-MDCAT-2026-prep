const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

content = content.replace(
  `                onClick={() => {
                  setIsLockedPopupOpen(false);
                  setIsSubscriptionModalOpen(true);
                }}`,
  `                onClick={() => {
                  setIsLockedPopupOpen(false);
                  setActiveTab('syllabus');
                  setIsSubscriptionModalOpen(true);
                }}`
);

fs.writeFileSync('src/App.tsx', content);
console.log('Patched popup subscribe button');
