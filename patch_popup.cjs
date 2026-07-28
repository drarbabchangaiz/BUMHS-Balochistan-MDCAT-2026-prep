const fs = require('fs');
const content = fs.readFileSync('src/App.tsx', 'utf-8');

const newContent = content.replace(
  "Your account does not have an active subscription. Subscribe now to unlock all subjects, MCQs, mock tests, revision notes, AI features, and the complete MDCAT preparation platform.",
  "This content is available only for subscribed students. Purchase a subscription to unlock the complete MDCAT preparation platform."
);

fs.writeFileSync('src/App.tsx', newContent);
