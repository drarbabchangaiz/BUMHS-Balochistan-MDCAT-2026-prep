export type Subject = 'Biology' | 'Chemistry' | 'Physics' | 'English' | 'Logical Reasoning';

export type Difficulty = 'Easy' | 'Medium' | 'BUMHS Hard' | 'Conceptual';

export const BALOCHISTAN_DISTRICTS = [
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
] as const;

export type StudentCategory = 'Fresher' | 'Repeater';

export type SubscriptionStatus = 'trial' | 'pending' | 'active' | 'expired';

export interface SubscriptionPlan {
  id: string;
  name: string;
  pricePkr: number;
  durationDays: number; // e.g. 365 for 1 year or 30 for 1 month
  features: string[];
  popular?: boolean;
  badge?: string;
}

export interface PaymentTransaction {
  id: string;
  orderRef: string;
  trxId: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  studentMobile: string;
  planId: string;
  planName: string;
  amountPkr: number;
  paymentMethod: 'easypaisa_wallet' | 'card' | 'otc';
  status: 'COMPLETED' | 'PROCESSING' | 'FAILED' | 'REFUNDED';
  createdAt: number;
  paymentDate?: number;
  expiryDate: number;
  gatewayAuthCode?: string;
  failureReason?: string;
  refundedAt?: number;
}

export interface StudentProfile {
  id: string;
  realName: string;
  email: string;
  contactNumber: string;
  district: string;
  category: StudentCategory;
  subscriptionStatus: SubscriptionStatus;
  currentPlanId?: string;
  currentPlanName?: string;
  paymentDate?: number;
  expiryDate?: number;
  easypaisaTrxId?: string;
  trxSubmittedAt?: number;
  isAdmin?: boolean;
  isVerified?: boolean;
  createdAt: number;
  testAttemptsCount: number;
  solvedMcqCount: number;
  subscriptionHistory?: PaymentTransaction[];
}

export interface Question {
  id: string;
  subject: Subject;
  unit: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  isPastPaper: boolean;
  pastPaperYear?: string; // e.g. "BUMHS 2025", "BUMHS 2024", "PMDC 2026 Model"
  difficulty: Difficulty;
  textbookRef?: string; // e.g. "Balochistan Textbook Board Class 12 Ch 4"
}

export interface SyllabusUnit {
  subject: Subject;
  unitNumber: number;
  title: string;
  topics: string[];
  mcqCount: number;
  weightagePct: string;
}

export interface TestResult {
  id: string;
  timestamp: number;
  title: string;
  score: number;
  total: number;
  timeTakenSeconds: number;
  subjectScores: Record<Subject, { correct: number; total: number }>;
  userAnswers: Record<string, number>; // questionId -> selectedOptionIndex
  mode: 'full-mock' | 'subject-quiz' | 'custom-practice';
  studentEmail?: string;
  studentName?: string;
}

export interface AITutorMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: number;
  topic?: string;
  isThinking?: boolean;
}

export interface MnemonicCard {
  id: string;
  subject: Subject;
  topic: string;
  title: string;
  mnemonic: string;
  explanation: string;
  textbookRef?: string;
}

