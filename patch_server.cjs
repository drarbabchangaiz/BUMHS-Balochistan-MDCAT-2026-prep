const fs = require('fs');
const content = fs.readFileSync('server.ts', 'utf-8');

// For /api/generate-mcqs
const generateMcqsOld = `app.post('/api/generate-mcqs', async (req, res) => {
  try {
    const { subject, unitTitle, count = 5, difficulty = 'Medium', customNote = '' } = req.body;`;

const generateMcqsNew = `app.post('/api/generate-mcqs', async (req, res) => {
  try {
    const { subject, unitTitle, count = 5, difficulty = 'Medium', customNote = '', subscriptionStatus, isAdmin } = req.body;
    if (!isAdmin && subscriptionStatus !== 'active') {
      return res.status(403).json({ success: false, error: 'Premium subscription required.' });
    }`;

let newContent = content.replace(generateMcqsOld, generateMcqsNew);

// For /api/ai-tutor
const aiTutorOld = `app.post('/api/ai-tutor', async (req, res) => {
  try {
    const { messages, subject, topic } = req.body;`;

const aiTutorNew = `app.post('/api/ai-tutor', async (req, res) => {
  try {
    const { messages, subject, topic, subscriptionStatus, isAdmin } = req.body;
    if (!isAdmin && subscriptionStatus !== 'active') {
      return res.status(403).json({ success: false, error: 'Premium subscription required.' });
    }`;

newContent = newContent.replace(aiTutorOld, aiTutorNew);

// For /api/explain-mcq
const explainMcqOld = `app.post('/api/explain-mcq', async (req, res) => {
  try {
    const { questionObj, userAnswerIndex } = req.body;`;

const explainMcqNew = `app.post('/api/explain-mcq', async (req, res) => {
  try {
    const { questionObj, userAnswerIndex, subscriptionStatus, isAdmin } = req.body;
    if (!isAdmin && subscriptionStatus !== 'active') {
      return res.status(403).json({ success: false, error: 'Premium subscription required.' });
    }`;

newContent = newContent.replace(explainMcqOld, explainMcqNew);

fs.writeFileSync('server.ts', newContent);
console.log('Backend patched');
