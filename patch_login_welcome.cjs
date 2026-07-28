const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

content = content.replace(
  `          onStudentAuthenticated={(studentProfile) => {
            handleSaveStudentProfile(studentProfile);
            setActiveTab('syllabus');
          }}`,
  `          onStudentAuthenticated={(studentProfile) => {
            handleSaveStudentProfile(studentProfile);
            setActiveTab('syllabus');
            setHasSeenWelcome(false);
          }}`
);

content = content.replace(
  `  const handleLogout = () => {
    setStudent(null);
    setIsAuthModalOpen(false);
  };`,
  `  const handleLogout = () => {
    setStudent(null);
    setIsAuthModalOpen(false);
    setHasSeenWelcome(false);
  };`
);

content = content.replace(
  `        onLogout={() => {
          setStudent(null);
          localStorage.removeItem('bumhs_mdcat_student_v1');
        }}`,
  `        onLogout={() => {
          setStudent(null);
          localStorage.removeItem('bumhs_mdcat_student_v1');
          setHasSeenWelcome(false);
        }}`
);

fs.writeFileSync('src/App.tsx', content);
console.log('App.tsx logout/login welcome state patched');
