const fs = require('fs');
const content = fs.readFileSync('src/components/AITutor.tsx', 'utf-8');

const oldFetch = `      const response = await fetch('/api/ai-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          subject: selectedSubject,
          topic: topicInput
        }),
      });`;

const newFetch = `      const stdRaw = localStorage.getItem('bumhs_current_student');
      const std = stdRaw ? JSON.parse(stdRaw) : null;
      const response = await fetch('/api/ai-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          subject: selectedSubject,
          topic: topicInput,
          subscriptionStatus: std?.subscriptionStatus,
          isAdmin: std?.isAdmin
        }),
      });`;

fs.writeFileSync('src/components/AITutor.tsx', content.replace(oldFetch, newFetch));
console.log('AITutor patched');
