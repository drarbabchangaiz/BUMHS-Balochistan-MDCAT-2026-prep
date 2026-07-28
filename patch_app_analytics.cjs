const fs = require('fs');
const content = fs.readFileSync('src/App.tsx', 'utf-8');

const oldAnalytics = `<AnalyticsView
              bookmarkedQuestions={bookmarkedQuestions}
              onRemoveBookmark={handleToggleBookmark}
              testHistory={testHistory}
              onRequestAIExplanation={handleRequestAIExplanation}
            />`;

const newAnalytics = `<AnalyticsView
              bookmarkedQuestions={bookmarkedQuestions}
              onRemoveBookmark={handleToggleBookmark}
              testHistory={testHistory}
              onRequestAIExplanation={handleRequestAIExplanation}
              questionPool={questionPool}
            />`;

fs.writeFileSync('src/App.tsx', content.replace(oldAnalytics, newAnalytics));
console.log('App.tsx AnalyticsView usage patched');
