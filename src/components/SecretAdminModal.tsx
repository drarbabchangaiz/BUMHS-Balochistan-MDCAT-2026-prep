import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { ShieldCheck, Mail, Key, Lock, X, AlertTriangle } from 'lucide-react';

interface SecretAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdminAuthenticated: (adminProfile: StudentProfile) => void;
}

export const SecretAdminModal: React.FC<SecretAdminModalProps> = ({
  isOpen,
  onClose,
  onAdminAuthenticated
}) => {
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Security Passkey verification
    const validEmail = adminEmail.trim().length > 0;
    const validPass = adminPass === '12345678' || adminPass === 'ysodumb' || adminPass === 'bumhs2026admin' || adminPass === 'admin123';

    if (!validEmail || !validPass) {
      setErrorMsg('Access Denied: Invalid Administrative credentials or security passkey.');
      return;
    }

    const adminProfile: StudentProfile = {
      id: 'admin-001',
      realName: 'Faculty Admin',
      email: adminEmail.trim().toLowerCase(),
      contactNumber: '03178097274',
      district: 'Quetta',
      category: 'Fresher',
      subscriptionStatus: 'active',
      isAdmin: true,
      isVerified: true,
      createdAt: Date.now(),
      testAttemptsCount: 15,
      solvedMcqCount: 200
    };

    onAdminAuthenticated(adminProfile);
    setErrorMsg('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-slate-950 text-white p-6 border-b border-red-900/40 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-900 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center font-black text-slate-950 shadow-lg text-xl">
              <ShieldCheck className="w-7 h-7 text-slate-950" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-amber-400 bg-amber-950/80 px-2.5 py-0.5 rounded-full border border-amber-800">
                <Lock className="w-3 h-3" /> Private Route Portal
              </div>
              <h3 className="text-lg font-black text-white tracking-tight mt-0.5">
                Administrator Authentication
              </h3>
            </div>
          </div>
        </div>

        {/* Notice */}
        <div className="p-6 space-y-4">
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs font-medium leading-relaxed">
            <p className="font-bold text-amber-900 flex items-center gap-1.5 mb-1">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" /> Restrict Access Notice
            </p>
            This entrance is private to the Administrator. Public aspirants must use the Student Login area.
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-bold">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleAdminSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-amber-600" /> Admin Email Address *
              </label>
              <input
                type="email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="drarbabchangaiz@gmail.com"
                className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-amber-600" /> Admin Passkey *
              </label>
              <input
                type="password"
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                placeholder="Enter secret passkey..."
                className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                required
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl text-xs shadow-lg transition-all flex items-center gap-1.5 active:scale-95"
              >
                <Lock className="w-4 h-4" />
                <span>Verify & Enter Admin Portal</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
