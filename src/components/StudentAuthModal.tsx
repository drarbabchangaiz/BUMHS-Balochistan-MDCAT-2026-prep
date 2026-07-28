import React, { useState } from 'react';
import { BALOCHISTAN_DISTRICTS, StudentCategory, StudentProfile } from '../types';
import { User, Mail, Phone, MapPin, GraduationCap, Sparkles, X, CheckCircle2, ShieldCheck, ArrowRight, Lock, Key } from 'lucide-react';

interface StudentAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentStudent: StudentProfile | null;
  onSaveProfile: (profile: StudentProfile) => void;
  onLogout?: () => void;
}

export const StudentAuthModal: React.FC<StudentAuthModalProps> = ({
  isOpen,
  onClose,
  currentStudent,
  onSaveProfile,
  onLogout
}) => {
  const [authTab, setAuthTab] = useState<'aspirant' | 'admin'>('aspirant');
  
  // Aspirant Fields
  const [realName, setRealName] = useState(currentStudent?.realName || '');
  const [email, setEmail] = useState(currentStudent?.email || '');
  const [contactNumber, setContactNumber] = useState(currentStudent?.contactNumber || '');
  const [district, setDistrict] = useState(currentStudent?.district || 'Quetta');
  const [category, setCategory] = useState<StudentCategory>(currentStudent?.category || 'Fresher');

  // Admin Fields
  const [adminEmail, setAdminEmail] = useState('drarbabchangaiz@gmail.com');
  const [adminPass, setAdminPass] = useState('');
  
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleAspirantSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!realName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!contactNumber.trim() || contactNumber.length < 10) {
      setErrorMsg('Please enter a valid contact/WhatsApp number (e.g. 03001234567).');
      return;
    }

    const updatedProfile: StudentProfile = {
      id: currentStudent?.id || `student-${Date.now()}`,
      realName: realName.trim(),
      email: email.trim().toLowerCase(),
      contactNumber: contactNumber.trim(),
      district,
      category,
      subscriptionStatus: currentStudent?.subscriptionStatus || 'trial',
      easypaisaTrxId: currentStudent?.easypaisaTrxId,
      trxSubmittedAt: currentStudent?.trxSubmittedAt,
      isAdmin: false,
      createdAt: currentStudent?.createdAt || Date.now(),
      testAttemptsCount: currentStudent?.testAttemptsCount || 0,
      solvedMcqCount: currentStudent?.solvedMcqCount || 0
    };

    onSaveProfile(updatedProfile);
    setErrorMsg('');
    onClose();
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminEmail.trim().toLowerCase() !== 'drarbabchangaiz@gmail.com' && adminPass !== 'bumhs2026admin' && adminPass !== 'admin123') {
      setErrorMsg('Invalid Admin credentials or passkey.');
      return;
    }

    const adminProfile: StudentProfile = {
      id: 'admin-001',
      realName: 'Faculty Admin',
      email: 'drarbabchangaiz@gmail.com',
      contactNumber: '03178097274',
      district: 'Quetta',
      category: 'Fresher',
      subscriptionStatus: 'active',
      isAdmin: true,
      createdAt: Date.now(),
      testAttemptsCount: 10,
      solvedMcqCount: 150
    };

    onSaveProfile(adminProfile);
    setErrorMsg('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in duration-200">
        {/* Modal Header */}
        <div className="bg-slate-950 text-white p-6 border-b border-red-900/40 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-900 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-600 to-rose-700 flex items-center justify-center font-black text-white shadow-lg text-xl border border-red-400/30">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-white tracking-tight">
                  Student Account Portal
                </h3>
                <span className="bg-emerald-950 text-emerald-300 border border-emerald-800 text-[9px] font-black uppercase px-2 py-0.5 rounded-full">
                  ∞ Unlimited Capacity
                </span>
              </div>
              <p className="text-xs text-red-300 font-medium">
                Register or manage your student profile for MDCAT 2026 (No registration limits)
              </p>
            </div>
          </div>
        </div>

        {errorMsg && (
          <div className="mx-6 mt-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-bold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-600 shrink-0"></span>
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Student Registration / Profile Form */}
        <form onSubmit={handleAspirantSubmit} className="p-6 space-y-4">
            {/* Real Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-red-600" /> Student Full Name *
              </label>
              <input
                type="text"
                value={realName}
                onChange={(e) => setRealName(e.target.value)}
                placeholder="e.g. Muhammad Baloch"
                className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-red-600" /> Email Address *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. m.baloch@gmail.com"
                className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white"
                required
              />
            </div>

            {/* Contact Number */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-red-600" /> Contact Number / WhatsApp *
              </label>
              <input
                type="text"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                placeholder="e.g. 03337891234"
                className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white"
                required
              />
            </div>

            {/* District & Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-red-600" /> Balochistan District *
                </label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white"
                >
                  {BALOCHISTAN_DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-red-600" /> Status *
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCategory('Fresher')}
                    className={`p-2.5 rounded-xl border text-xs font-extrabold transition-all text-center ${
                      category === 'Fresher'
                        ? 'bg-red-600 text-white border-red-600 shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Fresher
                  </button>
                  <button
                    type="button"
                    onClick={() => setCategory('Repeater')}
                    className={`p-2.5 rounded-xl border text-xs font-extrabold transition-all text-center ${
                      category === 'Repeater'
                        ? 'bg-red-600 text-white border-red-600 shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Repeater
                  </button>
                </div>
              </div>
            </div>

            {/* Trial Notice Box */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-950 text-white space-y-1.5 border border-slate-800">
              <div className="flex items-center justify-between text-xs font-black text-red-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-red-500" /> Free Practice Included
                </span>
                <span className="bg-red-950 text-red-300 border border-red-800 text-[10px] px-2 py-0.5 rounded-full">
                  MDCAT 2026
                </span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
                Register to save test attempts, bookmarks, and access high-yield past papers. Lifetime full portal access can be unlocked for <strong>100 PKR</strong> anytime.
              </p>
            </div>

            {/* Buttons */}
            <div className="pt-3 flex items-center justify-between gap-3 border-t border-slate-100">
              {currentStudent && onLogout ? (
                <button
                  type="button"
                  onClick={onLogout}
                  className="px-4 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl transition-all"
                >
                  Sign Out
                </button>
              ) : (
                <div></div>
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl text-xs shadow-lg transition-all flex items-center gap-1.5 active:scale-95"
                >
                  <span>{currentStudent ? 'Save Profile' : 'Start Free Student Session'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>
      </div>
    </div>
  );
};
