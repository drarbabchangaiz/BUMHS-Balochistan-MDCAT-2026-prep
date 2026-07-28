const fs = require('fs');
const content = fs.readFileSync('src/components/AuthPortalView.tsx', 'utf-8');

// 1. Update imports
let newContent = content.replace(
  "import { StudentProfile } from '../types';",
  "import { StudentProfile, BALOCHISTAN_DISTRICTS } from '../types';"
);

// 2. Remove old array
const oldArray = `  // Balochistan Districts List
  const balochistanDistricts = [
    'Quetta', 'Khuzdar', 'Turbat (Kech)', 'Loralai', 'Pishin', 'Zhob', 
    'Dera Bugti', 'Mastung', 'Jaffarabad', 'Sibi', 'Chaman', 'Panjgur', 
    'Nushki', 'Hub', 'Gwadar', 'Kalat', 'Kharan', 'Washuk', 'Lasbela', 
    'Barkhan', 'Musakhel', 'Sherani', 'Duki', 'Surab', 'Killa Saifullah', 
    'Killa Abdullah', 'Sohbatpur', 'Ziarat', 'Usta Muhammad'
  ];`;
newContent = newContent.replace(oldArray, "");

// 3. Update the handleStudentSubmit validation
const oldSubmitStart = `    // Register New Student
    if (!realName.trim()) {`;
const newSubmitStart = `    // Register New Student
    if (!realName.trim()) {`;
    
const oldSubmitCheck = `    if (!contactNumber.trim()) {
      setErrorMsg('Please enter your Mobile contact number.');
      return;
    }`;
const newSubmitCheck = `    if (!contactNumber.trim()) {
      setErrorMsg('Please enter your Mobile contact number.');
      return;
    }
    
    if (!BALOCHISTAN_DISTRICTS.includes(district as any)) {
      setErrorMsg('Please select a valid district from Balochistan from the list.');
      return;
    }`;

newContent = newContent.replace(oldSubmitCheck, newSubmitCheck);

// 4. Update the district form element
const oldDistrictHtml = `                        <select
                          value={district}
                          onChange={(e) => setDistrict(e.target.value)}
                          className="w-full text-sm bg-slate-950 border border-slate-800 rounded-xl p-3 font-semibold text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-slate-900"
                        >
                          {balochistanDistricts.map((dist) => (
                            <option key={dist} value={dist}>{dist}</option>
                          ))}
                        </select>`;

const newDistrictHtml = `                        <input
                          list="balochistan-districts-list"
                          value={district}
                          onChange={(e) => setDistrict(e.target.value)}
                          placeholder="Type or select district..."
                          className="w-full text-sm bg-slate-950 border border-slate-800 rounded-xl p-3 font-semibold text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-slate-900"
                          required
                        />
                        <datalist id="balochistan-districts-list">
                          {[...BALOCHISTAN_DISTRICTS].sort().map((dist) => (
                            <option key={dist} value={dist} />
                          ))}
                        </datalist>`;

newContent = newContent.replace(oldDistrictHtml, newDistrictHtml);

fs.writeFileSync('src/components/AuthPortalView.tsx', newContent);
console.log('AuthPortalView updated successfully.');
