const fs = require('fs');
const content = fs.readFileSync('src/App.tsx', 'utf-8');

const targetStr = `  useEffect(() => {
    if (student) {
      localStorage.setItem('bumhs_current_student', JSON.stringify(student));
    } else {
      localStorage.removeItem('bumhs_current_student');
    }
  }, [student]);`;

const newCode = `  useEffect(() => {
    if (student) {
      localStorage.setItem('bumhs_current_student', JSON.stringify(student));
    } else {
      localStorage.removeItem('bumhs_current_student');
    }
  }, [student]);

  // Check for subscription expiry
  useEffect(() => {
    if (student && student.subscriptionStatus === 'active' && student.expiryDate) {
      if (Date.now() > student.expiryDate) {
        const updated = { ...student, subscriptionStatus: 'expired' };
        setStudent(updated);
        setStudentsDb(prev => prev.map(s => s.id === updated.id ? updated : s));
        setIsSubscriptionModalOpen(true);
        alert('Your subscription has expired. Please renew to continue accessing premium content.');
      }
    }
  }, [student]);`;

const newContent = content.replace(targetStr, newCode);
fs.writeFileSync('src/App.tsx', newContent);
console.log('Successfully patched App.tsx expiry');
