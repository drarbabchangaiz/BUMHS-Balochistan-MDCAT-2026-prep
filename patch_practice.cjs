const fs = require('fs');
const content = fs.readFileSync('src/components/SyllabusExplorer.tsx', 'utf-8');

const newContent = content.replace(
  `                      <button
                        id={\`btn-practice-unit-\${unit.unitNumber}\`}
                        onClick={() => onPracticeUnit(unit.subject, unit.title)}`,
  `                      <button
                        id={\`btn-practice-unit-\${unit.unitNumber}\`}
                        onClick={() => {
                          if (!isSubscribed) {
                            onShowSubscription?.();
                            return;
                          }
                          onPracticeUnit(unit.subject, unit.title);
                        }}`
);
fs.writeFileSync('src/components/SyllabusExplorer.tsx', newContent);
