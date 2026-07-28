import express from 'express';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy Gemini client helper
let aiClient: GoogleGenAI | null = null;
function getAIClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not configured.');
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Health check API
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'BUMHS Balochistan MDCAT 2026 Prep' });
});

// API: Dynamic MCQ Generator for custom subject/unit practice
app.post('/api/generate-mcqs', async (req, res) => {
  try {
    const { subject, unitTitle, count = 5, difficulty = 'Medium', customNote = '', subscriptionStatus, isAdmin } = req.body;
    if (!isAdmin && subscriptionStatus !== 'active') {
      return res.status(403).json({ success: false, error: 'Premium subscription required.' });
    }

    const prompt = `Generate ${count} high-yield multiple-choice questions (MCQs) for Balochistan MDCAT 2026 aspirants.
Subject: ${subject}
Unit/Chapter: ${unitTitle || 'General Syllabus'}
Difficulty Level: ${difficulty}
Custom Requirements: ${customNote}

Guidelines:
1. Align strictly with the PMDC Uniform Curriculum MDCAT 2026 and Balochistan Textbook Board standards for Class 11 and Class 12.
2. Emulate the style and conceptual depth of BUMHS (Bolan University of Medical & Health Sciences) Quetta past papers.
3. Provide exactly 4 distinct plausible options [A, B, C, D] for each question.
4. Specify the zero-based index of the correct option (0 for A, 1 for B, 2 for C, 3 for D).
5. Provide a detailed, step-by-step explanation for the correct answer, including relevant formulas, mechanisms, or memory tips.
6. State the Balochistan Textbook Board chapter reference.`;

    const ai = getAIClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are an elite BUMHS Quetta MDCAT Question Author and Professor. Generate accurate, error-free, high-yield MDCAT MCQs for Balochistan students based on PMDC 2026 syllabus.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          description: 'List of generated MDCAT MCQs',
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING, description: 'The question stem' },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Exactly 4 distinct options'
              },
              correctIndex: { type: Type.INTEGER, description: '0 for A, 1 for B, 2 for C, 3 for D' },
              explanation: { type: Type.STRING, description: 'Step-by-step explanation' },
              textbookRef: { type: Type.STRING, description: 'Balochistan textbook reference' },
              difficulty: { type: Type.STRING, description: 'Easy, Medium, BUMHS Hard, or Conceptual' }
            },
            required: ['question', 'options', 'correctIndex', 'explanation', 'difficulty']
          }
        }
      }
    });

    const jsonText = response.text || '[]';
    const parsedMCQs = JSON.parse(jsonText);

    // Map into app Question structure
    const mcqs = parsedMCQs.map((q: any, idx: number) => ({
      id: `ai-${Date.now()}-${idx}`,
      subject: subject || 'Biology',
      unit: unitTitle || 'General Practice',
      question: q.question,
      options: Array.isArray(q.options) && q.options.length === 4 ? q.options : ['Option A', 'Option B', 'Option C', 'Option D'],
      correctIndex: typeof q.correctIndex === 'number' ? Math.max(0, Math.min(3, q.correctIndex)) : 0,
      explanation: q.explanation || 'Refer to PMDC 2026 syllabus guidelines.',
      isPastPaper: false,
      difficulty: q.difficulty || difficulty,
      textbookRef: q.textbookRef || 'Balochistan Textbook Board'
    }));

    res.json({ success: true, mcqs });
  } catch (err: any) {
    console.error('Error in /api/generate-mcqs:', err);
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to generate MCQs using Gemini API'
    });
  }
});

// API: AI MDCAT Tutor Chat
app.post('/api/ai-tutor', async (req, res) => {
  try {
    const { messages, subject, topic, subscriptionStatus, isAdmin } = req.body;
    if (!isAdmin && subscriptionStatus !== 'active') {
      return res.status(403).json({ success: false, error: 'Premium subscription required.' });
    }

    const formattedHistory = messages.map((m: { sender: string; text: string }) => `${m.sender === 'user' ? 'Student' : 'BUMHS AI Tutor'}: ${m.text}`).join('\n');

    const prompt = `Current Context: Subject - ${subject || 'General MDCAT'}, Topic - ${topic || 'Uniform Curriculum 2026'}\n\nConversation History:\n${formattedHistory}\n\nBUMHS AI Tutor:`;

    const ai = getAIClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: `You are the Lead BUMHS MDCAT 2026 Expert Tutor & Senior Faculty in Quetta, Balochistan.
Your goal is to guide Balochistan medical aspirants to score 180+ in the MDCAT 2026.
Key behaviors:
1. Explain complex physics numericals step-by-step with clear formulas and shortcut tricks.
2. For organic chemistry reactions, show mechanisms and distinguishing tests (Lucas, Tollen's, Iodoform).
3. For biology, offer high-yield memory tricks, mnemonics, and Balochistan Textbook Board key facts.
4. For English and Logical Reasoning, give precise rule explanations and pattern shortcuts.
5. Maintain an encouraging, academic, and supportive tone specifically tailored for students preparing for admission in BUMHS Quetta, GMC, LMC, BMC, etc.`,
        temperature: 0.7
      }
    });

    res.json({ success: true, text: response.text });
  } catch (err: any) {
    console.error('Error in /api/ai-tutor:', err);
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to fetch response from BUMHS AI Tutor'
    });
  }
});

// API: Detailed Question Explanation
app.post('/api/explain-mcq', async (req, res) => {
  try {
    const { question, options, correctIndex, userSelectedIndex, subject, unit } = req.body;

    const prompt = `Question: ${question}
Options:
A) ${options[0]}
B) ${options[1]}
C) ${options[2]}
D) ${options[3]}

Correct Answer: ${options[correctIndex]} (Option ${String.fromCharCode(65 + correctIndex)})
Student Selected: ${userSelectedIndex !== undefined ? `${options[userSelectedIndex]} (Option ${String.fromCharCode(65 + userSelectedIndex)})` : 'Not answered'}
Subject: ${subject}
Unit: ${unit}

Provide a comprehensive BUMHS MDCAT study explanation containing:
1. Core Scientific Concept / Rule involved
2. Step-by-step derivation / reason why Option ${String.fromCharCode(65 + correctIndex)} is strictly correct
3. Why the other options are incorrect
4. Balochistan Textbook Board High-Yield Memory Tip or Formula to remember for MDCAT 2026 exam.`;

    const ai = getAIClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are a senior MDCAT professor specializing in BUMHS Quetta past paper analysis and PMDC Uniform Curriculum 2026.'
      }
    });

    res.json({ success: true, explanation: response.text });
  } catch (err: any) {
    console.error('Error in /api/explain-mcq:', err);
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to generate detailed explanation'
    });
  }
});

// In-Memory Database for Easypaisa Gateway Transactions & Plans
interface ServerTransaction {
  id: string;
  orderRef: string;
  trxId: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  studentMobile: string; // The sender's mobile number
  planId: string;
  planName: string;
  amountPkr: number;
  paymentMethod: 'easypaisa_wallet' | 'card' | 'otc';
  status: 'PENDING_VERIFICATION' | 'APPROVED' | 'REJECTED' | 'REFUNDED';
  createdAt: number;
  paymentDate?: number;
  expiryDate?: number; // Only set when approved
  screenshotDataUrl?: string; // Optional receipt
  adminNotes?: string;
  failureReason?: string;
}

const EASYPAISA_STORE_ID = process.env.EASYPAISA_STORE_ID || 'BUMHS_MDCAT_MERCHANT_03178097274';

let serverTransactions: ServerTransaction[] = [];

let serverSubscriptionPlans = [
  {
    id: 'mdcat_pro_250',
    name: 'Pro Aspirant (Monthly)',
    pricePkr: 250,
    durationDays: 30,
    features: [
      'Full BUMHS Mock Tests',
      'AI Tutor Explanations',
      'Basic Performance Analytics'
    ],
    popular: true,
    badge: 'Pro'
  },
  {
    id: 'mdcat_ultra_500',
    name: 'Ultra Pro Aspirant (Monthly)',
    pricePkr: 500,
    durationDays: 30,
    features: [
      'Everything in Pro Aspirant',
      'Unlimited AI Generating',
      'Exclusive Past Paper Downloads',
      'Priority Support'
    ],
    badge: 'Ultra'
  }
];

// API: Submit Manual Easypaisa Payment
app.post('/api/easypaisa/submit-manual-payment', (req, res) => {
  try {
    const { studentId, studentEmail, studentName, senderMobile, trxId, amountPkr, planId, screenshotDataUrl } = req.body;

    if (!studentId || !senderMobile || !trxId || !amountPkr || !planId) {
      return res.status(400).json({ success: false, error: 'Missing required payment details.' });
    }

    const plan = serverSubscriptionPlans.find(p => p.id === planId) || serverSubscriptionPlans[0];
    const amount = Number(amountPkr);

    const timestamp = Date.now();
    const orderRef = `MANUAL-EP-${Math.floor(10000 + Math.random() * 90000)}`;

    const newTx: ServerTransaction = {
      id: `tx-${timestamp}`,
      orderRef,
      trxId: trxId.toString(),
      studentId,
      studentName: studentName || 'MDCAT Aspirant',
      studentEmail: studentEmail || 'student@bumhs.edu.pk',
      studentMobile: senderMobile.toString(),
      planId: plan.id,
      planName: plan.name,
      amountPkr: amount,
      paymentMethod: 'easypaisa_wallet',
      status: 'PENDING_VERIFICATION',
      createdAt: timestamp,
      screenshotDataUrl
    };

    serverTransactions.unshift(newTx);

    res.json({
      success: true,
      transaction: newTx,
      message: 'Payment submitted successfully. It is under review.'
    });
  } catch (err: any) {
    console.error('Error submitting manual payment:', err);
    res.status(500).json({ success: false, error: err.message || 'Failed to submit payment.' });
  }
});

// API: Admin Approve Payment
app.post('/api/easypaisa/approve-payment', (req, res) => {
  try {
    const { orderRef, adminNotes } = req.body;
    const tx = serverTransactions.find(t => t.orderRef === orderRef);
    
    if (!tx) {
      return res.status(404).json({ success: false, error: 'Transaction not found.' });
    }
    if (tx.status !== 'PENDING_VERIFICATION') {
      return res.status(400).json({ success: false, error: 'Transaction is not pending.' });
    }

    const plan = serverSubscriptionPlans.find(p => p.id === tx.planId);
    const durationDays = plan ? plan.durationDays : 30;

    tx.status = 'APPROVED';
    tx.adminNotes = adminNotes;
    tx.paymentDate = Date.now();
    tx.expiryDate = tx.paymentDate + (durationDays * 86400000);

    res.json({ success: true, transaction: tx, message: 'Payment approved.' });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// API: Admin Reject Payment
app.post('/api/easypaisa/reject-payment', (req, res) => {
  try {
    const { orderRef, adminNotes } = req.body;
    const tx = serverTransactions.find(t => t.orderRef === orderRef);
    
    if (!tx) {
      return res.status(404).json({ success: false, error: 'Transaction not found.' });
    }
    if (tx.status !== 'PENDING_VERIFICATION') {
      return res.status(400).json({ success: false, error: 'Transaction is not pending.' });
    }

    tx.status = 'REJECTED';
    tx.adminNotes = adminNotes;
    tx.failureReason = adminNotes || 'Rejected by Administrator.';

    res.json({ success: true, transaction: tx, message: 'Payment rejected.' });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// API: Fetch All Easypaisa Transactions
app.get('/api/easypaisa/transactions', (req, res) => {
  const { studentId } = req.query;
  if (studentId) {
    const filtered = serverTransactions.filter(t => t.studentId === studentId);
    return res.json({ success: true, transactions: filtered });
  }
  res.json({ success: true, transactions: serverTransactions });
});

// API: Manage Subscription Plans
app.get('/api/easypaisa/plans', (req, res) => {
  res.json({ success: true, plans: serverSubscriptionPlans });
});

app.post('/api/easypaisa/plans', (req, res) => {
  try {
    const { plans } = req.body;
    if (Array.isArray(plans)) {
      serverSubscriptionPlans = plans;
    }
    res.json({ success: true, plans: serverSubscriptionPlans });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
