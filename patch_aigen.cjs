const fs = require('fs');
const content = fs.readFileSync('src/components/AIGeneratorModal.tsx', 'utf-8');

const oldFetch = `      const response = await fetch('/api/generate-mcqs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject,
          unitTitle,
          count: mcqCount,
          difficulty,
          customNote,
        }),
      });`;

const newFetch = `      const stdRaw = localStorage.getItem('bumhs_current_student');
      const std = stdRaw ? JSON.parse(stdRaw) : null;
      const response = await fetch('/api/generate-mcqs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject,
          unitTitle,
          count: mcqCount,
          difficulty,
          customNote,
          subscriptionStatus: std?.subscriptionStatus,
          isAdmin: std?.isAdmin
        }),
      });`;

fs.writeFileSync('src/components/AIGeneratorModal.tsx', content.replace(oldFetch, newFetch));
console.log('AIGeneratorModal patched');
