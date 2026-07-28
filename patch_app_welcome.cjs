const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

if (!content.includes('WelcomeView')) {
  // Add import
  content = content.replace(
    "import { SubscriptionModal } from './components/SubscriptionModal';",
    "import { SubscriptionModal } from './components/SubscriptionModal';\nimport { WelcomeView } from './components/WelcomeView';"
  );

  // Add state
  const stateMatch = "const [isLockedPopupOpen, setIsLockedPopupOpen] = useState<boolean>(false);";
  const stateReplace = \`const [isLockedPopupOpen, setIsLockedPopupOpen] = useState<boolean>(false);
  const [hasSeenWelcome, setHasSeenWelcome] = useState<boolean>(() => {
    return localStorage.getItem('bumhs_has_seen_welcome_v1') === 'true';
  });\`;
  content = content.replace(stateMatch, stateReplace);

  // Add conditional render
  const renderMatch = "const isSubscribed = student.subscriptionStatus === 'active';";
  const renderReplace = \`  const handleContinueFromWelcome = () => {
    setHasSeenWelcome(true);
    localStorage.setItem('bumhs_has_seen_welcome_v1', 'true');
    setIsSubscriptionModalOpen(true);
  };

  if (!hasSeenWelcome && !student.isAdmin) {
    return <WelcomeView onContinue={handleContinueFromWelcome} />;
  }

  const isSubscribed = student.subscriptionStatus === 'active';\`;
  content = content.replace(renderMatch, renderReplace);

  fs.writeFileSync('src/App.tsx', content);
  console.log('App.tsx patched to include WelcomeView');
}
