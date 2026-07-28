const fs = require('fs');
const content = fs.readFileSync('src/App.tsx', 'utf-8');

const oldNav = `<Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        bookmarkedCount={bookmarkedIds.length}
        solvedCount={solvedIds.length}
        onOpenAIGenerator={() => setIsAIGenModalOpen(true)}
        student={student}`;

const newNav = `<Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        bookmarkedCount={bookmarkedIds.length}
        solvedCount={solvedIds.length}
        onOpenAIGenerator={() => {
          if (isSubscribed || student?.isAdmin) setIsAIGenModalOpen(true);
          else setIsSubscriptionModalOpen(true);
        }}
        student={student}`;

const patched = content.replace(oldNav, newNav);
fs.writeFileSync('src/App.tsx', patched);
console.log('App Navbar patched');
