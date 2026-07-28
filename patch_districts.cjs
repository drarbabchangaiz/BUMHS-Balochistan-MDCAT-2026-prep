const fs = require('fs');
const content = fs.readFileSync('src/types.ts', 'utf-8');

const oldDistrictsMatch = content.match(/export const BALOCHISTAN_DISTRICTS = \[[^\]]+\] as const;/);

if (oldDistrictsMatch) {
  const newDistricts = `export const BALOCHISTAN_DISTRICTS = [
  'Awaran',
  'Barkhan',
  'Chagai',
  'Chaman',
  'Dera Bugti',
  'Dukki',
  'Gwadar',
  'Harnai',
  'Hub',
  'Jaffarabad',
  'Jhal Magsi',
  'Kachhi (Bolan)',
  'Kalat',
  'Kech (Turbat)',
  'Kharan',
  'Khuzdar',
  'Killa Abdullah',
  'Killa Saifullah',
  'Kohlu',
  'Lasbela',
  'Loralai',
  'Mastung',
  'Musakhel',
  'Naseerabad',
  'Nushki',
  'Panjgur',
  'Pishin',
  'Quetta',
  'Shaheed Sikandarabad (Surab)',
  'Sherani',
  'Sibi',
  'Sohbatpur',
  'Usta Muhammad',
  'Washuk',
  'Zhob',
  'Ziarat'
] as const;`;

  const updatedContent = content.replace(oldDistrictsMatch[0], newDistricts);
  fs.writeFileSync('src/types.ts', updatedContent);
  console.log('Districts updated successfully.');
} else {
  console.error('Could not find BALOCHISTAN_DISTRICTS array.');
}
