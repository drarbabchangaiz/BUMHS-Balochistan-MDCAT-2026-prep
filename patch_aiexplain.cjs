const fs = require('fs');
const content = fs.readFileSync('src/components/AIExplanationModal.tsx', 'utf-8');

const oldFetch = `        const response = await fetch('/api/explain-mcq', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            question: question.question,
            options: question.options,
            correctIndex: question.correctIndex,
            userSelectedIndex,
            subject: question.subject,
            unit: question.unit,
          }),
        });`;

const newFetch = `        const stdRaw = localStorage.getItem('bumhs_current_student');
        const std = stdRaw ? JSON.parse(stdRaw) : null;
        const response = await fetch('/api/explain-mcq', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            question: question.question,
            options: question.options,
            correctIndex: question.correctIndex,
            userSelectedIndex,
            subject: question.subject,
            unit: question.unit,
            subscriptionStatus: std?.subscriptionStatus,
            isAdmin: std?.isAdmin
          }),
        });`;

fs.writeFileSync('src/components/AIExplanationModal.tsx', content.replace(oldFetch, newFetch));
console.log('AIExplanationModal patched');
