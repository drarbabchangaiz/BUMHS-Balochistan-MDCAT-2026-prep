const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Remove localStorage init
content = content.replace(
  `  const [hasSeenWelcome, setHasSeenWelcome] = useState<boolean>(() => {
    return localStorage.getItem('bumhs_has_seen_welcome_v1') === 'true';
  });`,
  `  const [hasSeenWelcome, setHasSeenWelcome] = useState<boolean>(false);`
);

// 2. Remove localStorage set and add condition to skip if active
content = content.replace(
  `  const handleContinueFromWelcome = () => {
    setHasSeenWelcome(true);
    localStorage.setItem('bumhs_has_seen_welcome_v1', 'true');
    setIsSubscriptionModalOpen(true);
  };

  if (!hasSeenWelcome && !student.isAdmin) {
    return <WelcomeView onContinue={handleContinueFromWelcome} />;
  }`,
  `  const handleContinueFromWelcome = () => {
    setHasSeenWelcome(true);
    setIsSubscriptionModalOpen(true);
  };

  if (!hasSeenWelcome && !student.isAdmin && student.subscriptionStatus !== 'active') {
    return <WelcomeView onContinue={handleContinueFromWelcome} />;
  }`
);

fs.writeFileSync('src/App.tsx', content);
console.log('App.tsx welcome state patched');
