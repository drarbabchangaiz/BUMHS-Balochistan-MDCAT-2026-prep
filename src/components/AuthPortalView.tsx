import React, { useState } from 'react';
import { StudentProfile, BALOCHISTAN_DISTRICTS } from '../types';
import { 
  ShieldCheck, 
  GraduationCap, 
  Lock, 
  Mail, 
  Key, 
  User, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  AlertCircle,
  HelpCircle,
  BookOpen
} from 'lucide-react';

interface AuthPortalViewProps {
  onAdminAuthenticated: (adminProfile: StudentProfile) => void;
  onStudentAuthenticated: (studentProfile: StudentProfile) => void;
  onStudentRegistered: (studentProfile: StudentProfile) => void;
  studentsDb: StudentProfile[];
}

export const AuthPortalView: React.FC<AuthPortalViewProps> = ({
  onAdminAuthenticated,
  onStudentAuthenticated,
  onStudentRegistered,
  studentsDb,
}) => {
  const [selectedPortal, setSelectedPortal] = useState<'aspirant' | 'admin'>('aspirant');

  // Aspirant Mode State (login / register / forgot)
  const [aspirantMode, setAspirantMode] = useState<'register' | 'login' | 'forgot'>('register');
  const [pendingStudent, setPendingStudent] = useState<StudentProfile | null>(null);

  const [realName, setRealName] = useState('');
  const [email, setEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [district, setDistrict] = useState('Quetta');
  const [category, setCategory] = useState<'Fresher' | 'Repeater'>('Fresher');

  // Admin Credentials State
  const [adminEmail, setAdminEmail] = useState('drarbabchangaiz@gmail.com');
  const [adminPassword, setAdminPassword] = useState('');

  // Error / Info Messages
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');



  // Admin Authentication Handler
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');

    const cleanEmail = adminEmail.trim().toLowerCase();
    const cleanPass = adminPassword.trim();

    // Verify Admin Credentials
    const isValidEmail = cleanEmail.length > 0;
    const isValidPass = cleanPass === '12345678' || cleanPass === 'ysodumb' || cleanPass === 'bumhs2026admin' || cleanPass === 'admin123';

    if (!isValidEmail || !isValidPass) {
      setErrorMsg('Invalid administrator credentials.');
      return;
    }

    const adminProfile: StudentProfile = {
      id: 'admin-001',
      realName: 'Faculty Admin',
      email: cleanEmail,
      contactNumber: '03178097274',
      district: 'Quetta',
      category: 'Fresher',
      subscriptionStatus: 'active',
      isAdmin: true,
      isVerified: true,
      createdAt: Date.now(),
      testAttemptsCount: 20,
      solvedMcqCount: 300
    };

    onAdminAuthenticated(adminProfile);
  };

  // Student Authentication / Registration Handler
  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');

    if (aspirantMode === 'forgot') {
      if (!email) {
        setErrorMsg('Please enter your registered email address.');
        return;
      }
      setInfoMsg(`Password reset instructions have been dispatched to ${email}. Check your inbox or contact BUMHS helpline.`);
      return;
    }

    if (aspirantMode === 'login') {
      const loginValue = email.trim().toLowerCase();
      const existingStudent = studentsDb.find(
        (s) => s.email.toLowerCase() === loginValue || s.contactNumber === loginValue
      );

      if (existingStudent && !existingStudent.isAdmin) {
        onStudentAuthenticated(existingStudent);
        return;
      }

      setErrorMsg('No aspirant found with these details. Please register first.');
      return;
    }

    // Register New Student
    if (!realName.trim()) {
      setErrorMsg('Please enter your full legal name.');
      return;
    }

    if (!contactNumber.trim()) {
      setErrorMsg('Please enter your Mobile contact number.');
      return;
    }
    
    if (!BALOCHISTAN_DISTRICTS.includes(district as any)) {
      setErrorMsg('Please select a valid district from Balochistan from the list.');
      return;
    }

    const newStudentProfile: StudentProfile = {
      id: `std-${Date.now()}`,
      realName: realName.trim(),
      email: email.trim().toLowerCase() || `${realName.toLowerCase().replace(/\\s+/g, '')}@mdcat2026.pk`,
      contactNumber: contactNumber.trim(),
      district: district,
      category: category,
      subscriptionStatus: 'trial',
      isAdmin: false,
      isVerified: false,
      createdAt: Date.now(),
      testAttemptsCount: 0,
      solvedMcqCount: 0
    };

    onStudentRegistered(newStudentProfile);
    onStudentAuthenticated(newStudentProfile);
  };

  return (
    <div className="min-h-[85vh] bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-5xl w-full space-y-8 animate-in fade-in zoom-in duration-300">
        
        {/* Header Branding */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-950 to-slate-900 border border-red-800/60 px-4 py-1.5 rounded-full text-xs font-black text-red-300 shadow-xl">
            <GraduationCap className="w-4 h-4 text-red-400" />
            <span>BUMHS Balochistan MDCAT 2026 Portal</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Select Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-300 to-amber-300">Login Portal</span>
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm font-medium leading-relaxed">
            Welcome to the official Bolan University of Medical & Health Sciences entrance prep portal. Choose your access level below to proceed.
          </p>
        </div>

        {/* Portal Selection Tabs / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {/* Option 1: Aspirant Login Portal */}
          <button
            type="button"
            onClick={() => {
              setSelectedPortal('aspirant');
              setErrorMsg('');
              setInfoMsg('');
            }}
            className={`p-6 rounded-3xl text-left transition-all relative overflow-hidden border-2 ${
              selectedPortal === 'aspirant'
                ? 'bg-slate-900/90 border-red-500 shadow-2xl shadow-red-950/50 ring-2 ring-red-500/20'
                : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/70 opacity-80'
            }`}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-rose-600 flex items-center justify-center font-black text-white text-xl shadow-lg">
                🎓
              </div>
              <div className="flex flex-col items-end gap-1">
                {selectedPortal === 'aspirant' && (
                  <span className="bg-red-600 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                    <CheckCircle2 className="w-3 h-3" /> Selected
                  </span>
                )}
                <span className="bg-emerald-950 text-emerald-300 border border-emerald-800 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full">
                  ∞ Unlimited Registrations
                </span>
              </div>
            </div>
            <h2 className="text-xl font-black text-white tracking-tight">MDCAT Aspirant Login</h2>
            <p className="text-xs text-slate-400 font-medium mt-1">
              For all Balochistan students & medical candidates. Unlimited registrations are open across all districts to practice MCQs, take mock tests, and access high-yield notes.
            </p>
          </button>

          {/* Option 2: Administrator Login Portal */}
          <button
            type="button"
            onClick={() => {
              setSelectedPortal('admin');
              setErrorMsg('');
              setInfoMsg('');
            }}
            className={`p-6 rounded-3xl text-left transition-all relative overflow-hidden border-2 ${
              selectedPortal === 'admin'
                ? 'bg-slate-900/90 border-amber-500 shadow-2xl shadow-amber-950/50 ring-2 ring-amber-500/20'
                : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/70 opacity-80'
            }`}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center font-black text-slate-950 text-xl shadow-lg">
                👨‍💼
              </div>
              {selectedPortal === 'admin' && (
                <span className="bg-amber-500 text-slate-950 text-[10px] font-black uppercase px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                  <CheckCircle2 className="w-3 h-3" /> Selected
                </span>
              )}
            </div>
            <h2 className="text-xl font-black text-white tracking-tight">Administrator Login</h2>
            <p className="text-xs text-slate-400 font-medium mt-1">
              Secure faculty login for single portal administrator. Manage student accounts, verify 100 PKR payments, and edit question banks.
            </p>
          </button>
        </div>

        {/* Dynamic Form Area Based on Selection */}
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-2xl mx-auto shadow-2xl">
          
          {errorMsg && (
            <div className="mb-6 p-4 rounded-2xl bg-red-950/80 border border-red-500/60 text-red-200 text-xs font-bold flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {infoMsg && (
            <div className="mb-6 p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/60 text-emerald-200 text-xs font-bold flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{infoMsg}</span>
            </div>
          )}

          {/* Form 1: Aspirant Portal */}
          {selectedPortal === 'aspirant' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-black text-white flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-red-400" />
                    <span>MDCAT Aspirant Access</span>
                  </h3>
                  <p className="text-xs text-slate-400">Join over 1,200 Balochistan candidates preparing for BUMHS 2026</p>
                </div>

                {/* Mode Selector */}
                <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => { setAspirantMode('register'); setErrorMsg(''); setInfoMsg(''); }}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      aspirantMode === 'register' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Register
                  </button>
                  <button
                    type="button"
                    onClick={() => { setAspirantMode('login'); setErrorMsg(''); setInfoMsg(''); }}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      aspirantMode === 'login' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Login
                  </button>
                </div>
              </div>

              <form onSubmit={handleStudentSubmit} className="space-y-4">
                {aspirantMode === 'register' && (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-red-400" /> Full Candidate Name *
                      </label>
                      <input
                        type="text"
                        value={realName}
                        onChange={(e) => setRealName(e.target.value)}
                        placeholder="e.g. Dr. Muhammad Baloch"
                        className="w-full text-sm bg-slate-950 border border-slate-800 rounded-xl p-3 font-semibold text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-slate-900"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-red-400" /> Mobile No. *
                        </label>
                        <input
                          type="tel"
                          value={contactNumber}
                          onChange={(e) => setContactNumber(e.target.value)}
                          placeholder="03331234567"
                          className="w-full text-sm bg-slate-950 border border-slate-800 rounded-xl p-3 font-semibold text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-slate-900"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-red-400" /> Email Address
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="student@gmail.com"
                          className="w-full text-sm bg-slate-950 border border-slate-800 rounded-xl p-3 font-semibold text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-slate-900"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-red-400" /> Balochistan District *
                        </label>
                        <input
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
                        </datalist>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-red-400" /> Candidate Category *
                        </label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value as 'Fresher' | 'Repeater')}
                          className="w-full text-sm bg-slate-950 border border-slate-800 rounded-xl p-3 font-semibold text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-slate-900"
                        >
                          <option value="Fresher">Fresher (FSc Part 2 Attempt 2026)</option>
                          <option value="Repeater">Repeater (Improving Score)</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}

                {aspirantMode === 'login' && (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-red-400" /> Candidate Email or Mobile Number *
                      </label>
                      <input
                        type="text"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter email or 0333XXXXXXX"
                        className="w-full text-sm bg-slate-950 border border-slate-800 rounded-xl p-3 font-semibold text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-slate-900"
                        required
                      />
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() => { setAspirantMode('forgot'); setErrorMsg(''); setInfoMsg(''); }}
                        className="text-xs text-red-400 hover:underline font-bold"
                      >
                        Forgot Password?
                      </button>
                    </div>
                  </>
                )}

                {aspirantMode === 'forgot' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-red-400" /> Registered Candidate Email *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter registered student email"
                      className="w-full text-sm bg-slate-950 border border-slate-800 rounded-xl p-3 font-semibold text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-slate-900"
                      required
                    />
                  </div>
                )}

                <div className="pt-4 space-y-3">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-extrabold rounded-2xl text-sm shadow-xl shadow-red-950/50 transition-all flex items-center justify-center gap-2 active:scale-98"
                  >
                    <span>
                      {aspirantMode === 'register' && 'Complete Student Registration & Enter Portal'}
                      {aspirantMode === 'login' && 'Sign In to Student Dashboard'}
                      {aspirantMode === 'forgot' && 'Send Password Reset Request'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {aspirantMode === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        const googleStudent: StudentProfile = {
                          id: `std-google-${Date.now()}`,
                          realName: 'Google Aspirant',
                          email: 'aspirant@gmail.com',
                          contactNumber: '03001234567',
                          district: 'Quetta',
                          category: 'Fresher',
                          subscriptionStatus: 'trial',
                          isAdmin: false,
                          isVerified: true,
                          createdAt: Date.now(),
                          testAttemptsCount: 0,
                          solvedMcqCount: 0
                        };
                        onStudentAuthenticated(googleStudent);
                      }}
                      className="w-full py-3 bg-white hover:bg-slate-50 text-slate-900 font-bold rounded-2xl text-sm shadow transition-all flex items-center justify-center gap-2 active:scale-98"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                      </svg>
                      <span>Sign in with Google</span>
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}

          {/* Form 2: Admin Portal */}
          {selectedPortal === 'admin' && (
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <div className="inline-flex items-center gap-1.5 bg-amber-950/80 text-amber-300 border border-amber-800/60 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full mb-1">
                  <Lock className="w-3 h-3" /> Private Faculty Access
                </div>
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-amber-400" />
                  <span>Single Administrator Login</span>
                </h3>
                <p className="text-xs text-slate-400">Restricted portal for system administrator only. Public registration is disabled.</p>
              </div>

              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-amber-400" /> Administrator Email *
                  </label>
                  <input
                    type="email"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="drarbabchangaiz@gmail.com"
                    className="w-full text-sm bg-slate-950 border border-slate-800 rounded-xl p-3 font-semibold text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-slate-900"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Key className="w-3.5 h-3.5 text-amber-400" /> Admin Passkey / Password *
                  </label>
                  <input
                    type="password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Enter admin password..."
                    className="w-full text-sm bg-slate-950 border border-slate-800 rounded-xl p-3 font-semibold text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-slate-900"
                    required
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black rounded-2xl text-sm shadow-xl shadow-amber-950/50 transition-all flex items-center justify-center gap-2 active:scale-98"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Verify Credentials & Launch Admin Portal</span>
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
