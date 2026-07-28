import React, { useState, useEffect } from 'react';
import { StudentProfile, BALOCHISTAN_DISTRICTS, Question, Subject, Difficulty } from '../types';
import { 
  Users, 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  Search, 
  Filter, 
  Plus, 
  Trash2, 
  Check, 
  RefreshCw, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  BookOpen, 
  TrendingUp, 
  Award,
  Sparkles,
  Smartphone
} from 'lucide-react';

interface AdminPortalProps {
  students: StudentProfile[];
  onUpdateStudents: (updated: StudentProfile[]) => void;
  questionPool: Question[];
  onAddQuestion: (newQ: Question) => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  students,
  onUpdateStudents,
  questionPool,
  onAddQuestion
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'students' | 'districts' | 'mcq-author' | 'transactions'>('students');
  const [searchQuery, setSearchQuery] = useState('');
  const [districtFilter, setDistrictFilter] = useState('all');

  const [transactions, setTransactions] = useState<any[]>([]);
  const [isLoadingTx, setIsLoadingTx] = useState(false);

  useEffect(() => {
    if (activeSubTab === 'transactions') {
      setIsLoadingTx(true);
      fetch('/api/easypaisa/transactions')
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setTransactions(data.transactions);
          }
        })
        .catch(console.error)
        .finally(() => setIsLoadingTx(false));
    }
  }, [activeSubTab]);

  // New MCQ Author State
  const [mcqSubject, setMcqSubject] = useState<Subject>('Biology');
  const [mcqUnit, setMcqUnit] = useState('');
  const [mcqStem, setMcqStem] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctIdx, setCorrectIdx] = useState<number>(0);
  const [explanation, setExplanation] = useState('');
  const [textbookRef, setTextbookRef] = useState('Balochistan Textbook Board Class 12');
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium');
  const [authorSuccessMsg, setAuthorSuccessMsg] = useState('');

  // Metrics
  const totalStudents = students.length;
  const freshersCount = students.filter(s => s.category === 'Fresher').length;
  const repeatersCount = students.filter(s => s.category === 'Repeater').length;

  // Handlers for Student Actions
  const handleDeleteStudent = (id: string) => {
    if (window.confirm('Are you sure you want to remove this student record?')) {
      const updated = students.filter(s => s.id !== id);
      onUpdateStudents(updated);
    }
  };

  // Filtered Students
  const filteredStudents = students.filter(s => {
    const matchesSearch = 
      s.realName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.contactNumber.includes(searchQuery);

    const matchesDistrict = districtFilter === 'all' || s.district === districtFilter;

    return matchesSearch && matchesDistrict;
  });

  // Handle Add MCQ
  const handleCreateMCQ = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mcqStem.trim() || !optA || !optB || !optC || !optD || !mcqUnit.trim()) {
      alert('Please fill in all MCQ fields.');
      return;
    }

    const newQ: Question = {
      id: `admin-q-${Date.now()}`,
      subject: mcqSubject,
      unit: mcqUnit.trim(),
      question: mcqStem.trim(),
      options: [optA.trim(), optB.trim(), optC.trim(), optD.trim()],
      correctIndex: correctIdx,
      explanation: explanation.trim() || 'Balochistan MDCAT 2026 Faculty Explanation',
      isPastPaper: true,
      pastPaperYear: 'PMDC 2026 Model',
      difficulty,
      textbookRef: textbookRef.trim()
    };

    onAddQuestion(newQ);
    setAuthorSuccessMsg('MCQ successfully added to BUMHS 2026 question bank!');
    setMcqStem('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setExplanation('');

    setTimeout(() => setAuthorSuccessMsg(''), 4000);
  };

  return (
    <div id="admin-portal-container" className="space-y-6">
      {/* Top Banner Header */}
      <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-red-900/50 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-red-950 text-red-300 border border-red-800 px-3.5 py-1 rounded-full text-xs font-bold mb-3">
              <ShieldCheck className="w-4 h-4 text-red-400" />
              Super Admin Control Center • drarbabchangaiz@gmail.com
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              BUMHS MDCAT 2026 Portal Management
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              District Student Roster • MCQ Pool Management
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 bg-slate-900/90 p-2 rounded-2xl border border-slate-800">
            <button
              onClick={() => setActiveSubTab('students')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                activeSubTab === 'students' ? 'bg-red-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" /> Students ({totalStudents})
            </button>
            <button
              onClick={() => setActiveSubTab('districts')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                activeSubTab === 'districts' ? 'bg-red-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              <MapPin className="w-4 h-4" /> Districts
            </button>
            <button
              onClick={() => setActiveSubTab('mcq-author')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                activeSubTab === 'mcq-author' ? 'bg-red-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" /> Add 2026 MCQ
            </button>
            <button
              onClick={() => setActiveSubTab('transactions')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                activeSubTab === 'transactions' ? 'bg-emerald-600 text-white shadow' : 'text-slate-300 hover:text-emerald-400'
              }`}
            >
              <CreditCard className="w-4 h-4" /> Transactions
            </button>
          </div>
        </div>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
        {/* Total Students */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Registered Students</span>
            <span className="text-[10px] font-black uppercase text-emerald-800 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded-full">
              ∞ Unlimited
            </span>
          </div>
          <span className="text-3xl font-black text-slate-900">{totalStudents}</span>
          <span className="text-xs font-semibold text-slate-500 block">
            Freshers: <strong className="text-slate-800">{freshersCount}</strong> | Repeaters: <strong className="text-slate-800">{repeatersCount}</strong>
          </span>
        </div>

        {/* Question Pool */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">2026 Question Bank</span>
          <span className="text-3xl font-black text-red-600">{questionPool.length}</span>
          <span className="text-xs font-semibold text-slate-500 block">
            High-Yield MCQs
          </span>
        </div>
      </div>

      {/* SUB-TAB CONTENT 1: STUDENTS DIRECTORY */}
      {activeSubTab === 'students' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
          {/* Table Header & Search Filter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-extrabold text-slate-900 text-lg">Balochistan MDCAT Aspirants Roster</h3>
              <p className="text-xs text-slate-500">View registered students, districts, and categories</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search name, email, district..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600 font-semibold"
                />
              </div>

              <select
                value={districtFilter}
                onChange={(e) => setDistrictFilter(e.target.value)}
                className="text-xs bg-slate-50 border border-slate-200 rounded-xl p-2 font-bold focus:outline-none focus:ring-2 focus:ring-red-600 max-w-[140px]"
              >
                <option value="all">All Districts</option>
                {BALOCHISTAN_DISTRICTS.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Students List Table */}
          {filteredStudents.length === 0 ? (
            <div className="p-12 text-center text-slate-500 text-xs font-semibold">
              No student records matched your search query or filter.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-extrabold uppercase text-[10px]">
                    <th className="p-3">Student Name</th>
                    <th className="p-3">Contact & Email</th>
                    <th className="p-3">District</th>
                    <th className="p-3">Category</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {filteredStudents.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/80 transition-all">
                      <td className="p-3 font-bold text-slate-900">
                        <div className="flex items-center gap-2">
                          <span className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center font-black text-xs shrink-0">
                            {s.realName.charAt(0).toUpperCase()}
                          </span>
                          <div>
                            <span>{s.realName}</span>
                            {s.isAdmin && (
                              <span className="block text-[9px] text-red-600 font-bold">SUPER ADMIN</span>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="p-3">
                        <div className="text-slate-900 font-bold">{s.contactNumber}</div>
                        <div className="text-slate-500 text-[11px]">{s.email}</div>
                      </td>

                      <td className="p-3 font-bold text-slate-800">
                        {s.district}
                      </td>

                      <td className="p-3">
                        <div className="flex items-center gap-1 mb-1">
                          {s.isVerified ? (
                            <span className="bg-blue-100 text-blue-800 border border-blue-200 text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                              <Check className="w-2.5 h-2.5" /> Verified
                            </span>
                          ) : (
                            <span className="bg-red-50 text-red-700 border border-red-200 text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                              Unverified
                            </span>
                          )}
                        </div>
                        <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${
                          s.category === 'Fresher'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'bg-purple-50 text-purple-700 border border-purple-200'
                        }`}>
                          {s.category}
                        </span>
                      </td>

                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleDeleteStudent(s.id)}
                            className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-all"
                            title="Delete Student"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB CONTENT 3: DISTRICTS BREAKDOWN */}
      {activeSubTab === 'districts' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div>
            <h3 className="font-extrabold text-slate-900 text-lg">Balochistan District Distribution</h3>
            <p className="text-xs text-slate-500">Student enrollment metrics across Balochistan's 33 districts</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {BALOCHISTAN_DISTRICTS.map((d) => {
              const count = students.filter(s => s.district === d).length;
              return (
                <div key={d} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-800 text-xs block">{d}</span>
                    <span className="text-[11px] text-slate-500">{count} Candidates</span>
                  </div>
                  <span className={`text-xs font-black px-2 py-1 rounded-lg ${
                    count > 0 ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-500'
                  }`}>
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB CONTENT 4: ADD CUSTOM 2026 MCQ */}
      {activeSubTab === 'mcq-author' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5 max-w-3xl">
          <div>
            <h3 className="font-extrabold text-slate-900 text-lg">Add High-Yield BUMHS 2026 MCQ</h3>
            <p className="text-xs text-slate-500">Author custom questions for Balochistan students based on PMDC 2026 syllabus</p>
          </div>

          {authorSuccessMsg && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold rounded-xl text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{authorSuccessMsg}</span>
            </div>
          )}

          <form onSubmit={handleCreateMCQ} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
                <select
                  value={mcqSubject}
                  onChange={(e) => setMcqSubject(e.target.value as Subject)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900"
                >
                  <option value="Biology">Biology</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Physics">Physics</option>
                  <option value="English">English</option>
                  <option value="Logical Reasoning">Logical Reasoning</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Unit / Chapter Title</label>
                <input
                  type="text"
                  placeholder="e.g. Bioenergetics & Respiration"
                  value={mcqUnit}
                  onChange={(e) => setMcqUnit(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Difficulty</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="BUMHS Hard">BUMHS Hard</option>
                  <option value="Conceptual">Conceptual</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Question Stem *</label>
              <textarea
                rows={2}
                placeholder="Enter the full question stem..."
                value={mcqStem}
                onChange={(e) => setMcqStem(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 font-semibold text-slate-900"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Option A</label>
                <input
                  type="text"
                  value={optA}
                  onChange={(e) => setOptA(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold text-slate-900"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Option B</label>
                <input
                  type="text"
                  value={optB}
                  onChange={(e) => setOptB(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold text-slate-900"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Option C</label>
                <input
                  type="text"
                  value={optC}
                  onChange={(e) => setOptC(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold text-slate-900"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Option D</label>
                <input
                  type="text"
                  value={optD}
                  onChange={(e) => setOptD(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold text-slate-900"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Correct Option Index</label>
                <select
                  value={correctIdx}
                  onChange={(e) => setCorrectIdx(Number(e.target.value))}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900"
                >
                  <option value={0}>Option A</option>
                  <option value={1}>Option B</option>
                  <option value={2}>Option C</option>
                  <option value={3}>Option D</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Textbook Reference</label>
                <input
                  type="text"
                  value={textbookRef}
                  onChange={(e) => setTextbookRef(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Detailed Explanation</label>
              <textarea
                rows={2}
                placeholder="Step-by-step conceptual solution or textbook rule..."
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 font-semibold text-slate-900"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-extrabold rounded-xl text-xs shadow-lg transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add Question to 2026 Pool
            </button>
          </form>
        </div>
      )}

      
      {/* SUB-TAB CONTENT 5: EASYPAISA TRANSACTIONS */}
      {activeSubTab === 'transactions' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-emerald-500" /> Easypaisa Manual Verification
              </h3>
              <p className="text-xs text-slate-500">Live subscription payments via official Easypaisa merchant portal (03178097274)</p>
            </div>
            {isLoadingTx && <RefreshCw className="w-5 h-5 text-slate-400 animate-spin" />}
          </div>

          <div className="space-y-4">
            {transactions.length === 0 && !isLoadingTx ? (
              <div className="p-8 text-center text-slate-500 border border-slate-200 rounded-xl">
                No Easypaisa transactions found.
              </div>
            ) : (
              transactions.map((tx: any) => (
                <div key={tx.id} className="border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col md:flex-row gap-4 bg-slate-50 hover:bg-white transition-colors shadow-sm">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-slate-900 font-bold bg-slate-200 px-2 py-0.5 rounded text-xs">{tx.orderRef}</span>
                        {tx.status === 'APPROVED' ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded text-[10px] font-black uppercase">
                            <CheckCircle2 className="w-3 h-3" /> APPROVED
                          </span>
                        ) : tx.status === 'PENDING_VERIFICATION' ? (
                          <span className="inline-flex items-center gap-1 text-amber-700 bg-amber-100 px-2 py-0.5 rounded text-[10px] font-black uppercase">
                            <Clock className="w-3 h-3" /> PENDING VERIFICATION
                          </span>
                        ) : tx.status === 'REJECTED' ? (
                          <span className="inline-flex items-center gap-1 text-red-700 bg-red-100 px-2 py-0.5 rounded text-[10px] font-black uppercase">
                            REJECTED
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-slate-700 bg-slate-200 px-2 py-0.5 rounded text-[10px] font-black uppercase">
                            {tx.status}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-slate-500 font-medium">
                        {new Date(tx.createdAt).toLocaleString()}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-0.5">Student Info</p>
                        <p className="font-semibold text-slate-900">{tx.studentName}</p>
                        <p className="text-slate-600">{tx.studentEmail}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-0.5">Payment Info</p>
                        <p className="font-semibold text-slate-900">Amount: <span className="text-emerald-600">{tx.amountPkr} PKR</span></p>
                        <p className="text-slate-600">Plan: {tx.planName}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-0.5">Easypaisa Details</p>
                        <p className="font-semibold text-slate-900">Trx ID: {tx.trxId}</p>
                        <p className="text-slate-600">Sender: {tx.studentMobile}</p>
                      </div>
                      {tx.adminNotes && (
                        <div>
                          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-0.5">Admin Notes</p>
                          <p className="text-slate-600 italic">{tx.adminNotes}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {tx.screenshotDataUrl && (
                    <div className="w-full md:w-32 lg:w-48 shrink-0 flex items-center justify-center bg-slate-200 rounded-lg overflow-hidden border border-slate-300">
                      <a href={tx.screenshotDataUrl} target="_blank" rel="noopener noreferrer">
                        <img src={tx.screenshotDataUrl} alt="Receipt" className="object-contain w-full h-full max-h-32 md:max-h-full cursor-pointer hover:opacity-90" />
                      </a>
                    </div>
                  )}

                  {tx.status === 'PENDING_VERIFICATION' && (
                    <div className="flex flex-col gap-2 shrink-0 justify-center min-w-[120px]">
                      <button
                        onClick={() => {
                          const notes = prompt('Add optional admin notes for approval:');
                          if (notes !== null) {
                            fetch('/api/easypaisa/approve-payment', {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ orderRef: tx.orderRef, adminNotes: notes })
                            })
                            .then(res => res.json())
                            .then(data => {
                              if(data.success) {
                                setTransactions(transactions.map((t: any) => t.orderRef === tx.orderRef ? data.transaction : t));
                                const std = students.find((s) => s.id === tx.studentId);
                                if (std) {
                                  onUpdateStudents(students.map((s) => s.id === tx.studentId ? {
                                    ...s,
                                    subscriptionStatus: 'active',
                                    currentPlanId: tx.planId,
                                    currentPlanName: tx.planName,
                                    paymentDate: Date.now()
                                  } : s));
                                }
                                alert('Payment approved and student subscription activated.');
                              } else {
                                alert(data.error);
                              }
                            });
                          }
                        }}
                        className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs shadow-sm transition-all"
                      >
                        <CheckCircle2 className="w-4 h-4 inline-block mr-1" /> Approve
                      </button>
                      <button
                        onClick={() => {
                          const notes = prompt('Enter reason for rejection (required):');
                          if (notes) {
                            fetch('/api/easypaisa/reject-payment', {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ orderRef: tx.orderRef, adminNotes: notes })
                            })
                            .then(res => res.json())
                            .then(data => {
                              if(data.success) {
                                setTransactions(transactions.map((t: any) => t.orderRef === tx.orderRef ? data.transaction : t));
                              } else {
                                alert(data.error);
                              }
                            });
                          }
                        }}
                        className="w-full py-2 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg text-xs shadow-sm transition-all"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
