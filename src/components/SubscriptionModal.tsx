import React, { useState, useEffect } from 'react';
import { CreditCard, Smartphone, Check, ArrowRight, ShieldCheck, Clock, Download, AlertTriangle, Image as ImageIcon } from 'lucide-react';
import { StudentProfile, SubscriptionPlan } from '../types';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: StudentProfile | null;
  onSubscriptionActivated: (updatedStudent: StudentProfile) => void;
  onRequestOpenRegister?: () => void;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  student,
  onSubscriptionActivated,
  onRequestOpenRegister
}) => {
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  
  const [trxId, setTrxId] = useState('');
  const [senderMobile, setSenderMobile] = useState('');
  const [screenshotDataUrl, setScreenshotDataUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [checkoutStep, setCheckoutStep] = useState<'plans' | 'payment' | 'success' | 'failed'>('plans');
  const [paymentResult, setPaymentResult] = useState<{
    success: boolean;
    orderRef?: string;
    message?: string;
  } | null>(null);

  useEffect(() => {
    fetch('/api/easypaisa/plans')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setPlans(data.plans);
          setSelectedPlan(data.plans[0]);
        }
      })
      .catch(console.error);
  }, []);

  if (!isOpen) return null;

  if (!student) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
        <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl p-6 text-center space-y-4">
          <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
          <h2 className="text-xl font-black text-slate-900">Authentication Required</h2>
          <p className="text-sm text-slate-600">Please login or register to subscribe to a MDCAT plan.</p>
          <button
            onClick={() => {
              onClose();
              onRequestOpenRegister?.();
            }}
            className="w-full py-3 bg-red-600 text-white font-bold rounded-xl shadow-lg hover:bg-red-500 transition-all"
          >
            Login / Register
          </button>
        </div>
      </div>
    );
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshotDataUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitPayment = async () => {
    if (!selectedPlan || !trxId || !senderMobile) return;
    setIsProcessing(true);
    setPaymentResult(null);

    try {
      const initRes = await fetch('/api/easypaisa/submit-manual-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: student.id,
          studentEmail: student.email,
          studentName: student.realName,
          senderMobile,
          trxId,
          planId: selectedPlan.id,
          amountPkr: selectedPlan.pricePkr,
          screenshotDataUrl
        })
      });
      const initData = await initRes.json();

      if (!initData.success) {
        throw new Error(initData.error || 'Failed to submit payment details');
      }

      setCheckoutStep('success');
      setPaymentResult({
        success: true,
        orderRef: initData.transaction.orderRef,
        message: initData.message
      });

    } catch (err: any) {
      setCheckoutStep('failed');
      setPaymentResult({
        success: false,
        message: err.message
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative">
        <div className="bg-slate-950 px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center">
              <Smartphone className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-white font-extrabold text-sm sm:text-base">Manual Verification Subscription</h2>
              <p className="text-emerald-400 text-[10px] sm:text-xs font-bold tracking-wider">OFFICIAL EASYPAISA GATEWAY</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors p-2">
            ✕
          </button>
        </div>

        <div className="p-6">
          {checkoutStep === 'plans' && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">Choose Your Plan</h3>
                <p className="text-sm text-slate-500">Unlock premium MDCAT preparation tools.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan)}
                    className={`border-2 rounded-2xl p-5 cursor-pointer transition-all relative ${
                      selectedPlan?.id === plan.id
                        ? 'border-emerald-500 bg-emerald-50 shadow-md scale-[1.02]'
                        : 'border-slate-200 hover:border-emerald-300'
                    }`}
                  >
                    {plan.badge && (
                      <span className="absolute -top-3 left-4 bg-emerald-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {plan.badge}
                      </span>
                    )}
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-extrabold text-slate-900">{plan.name}</h4>
                        <div className="text-2xl font-black text-emerald-600 mt-1">
                          {plan.pricePkr} <span className="text-sm text-slate-500 font-bold">PKR/mo</span>
                        </div>
                      </div>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                        selectedPlan?.id === plan.id ? 'border-emerald-500 bg-emerald-500' : 'border-slate-300'
                      }`}>
                        {selectedPlan?.id === plan.id && <Check className="w-3.5 h-3.5 text-white" />}
                      </div>
                    </div>
                    <ul className="space-y-2 text-xs text-slate-600 font-medium">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setCheckoutStep('payment')}
                disabled={!selectedPlan}
                className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-extrabold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Payment <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {checkoutStep === 'payment' && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <button onClick={() => setCheckoutStep('plans')} className="text-sm font-bold text-slate-500 hover:text-slate-900">
                  ← Back
                </button>
                <h3 className="text-lg font-black text-slate-900">Easypaisa Manual Payment</h3>
              </div>
              
              <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200">
                <h4 className="font-bold text-emerald-800 mb-2">Instructions</h4>
                <ol className="list-decimal list-inside text-sm text-emerald-700 space-y-1 font-medium">
                  <li>Open your Easypaisa app or use a retail shop.</li>
                  <li>Send exactly <strong className="font-black text-emerald-900">{selectedPlan?.pricePkr} PKR</strong> to Easypaisa number <strong className="font-black text-emerald-900">03178097274</strong>.</li>
                  <li>Enter the Transaction ID (Trx ID) below after sending.</li>
                  <li>Optional: Upload the screenshot for faster verification.</li>
                </ol>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Transaction ID (Trx ID) *
                  </label>
                  <input
                    type="text"
                    value={trxId}
                    onChange={(e) => setTrxId(e.target.value)}
                    placeholder="e.g. 1234567890"
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Sender Mobile No *
                  </label>
                  <input
                    type="text"
                    value={senderMobile}
                    onChange={(e) => setSenderMobile(e.target.value)}
                    placeholder="03XX XXXXXXX"
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Payment Screenshot (Optional)
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                  />
                </div>
                {screenshotDataUrl && (
                   <div className="mt-3">
                     <img src={screenshotDataUrl} alt="Preview" className="h-32 object-contain rounded-lg border border-slate-200" />
                   </div>
                )}
              </div>

              <button
                onClick={handleSubmitPayment}
                disabled={isProcessing || !trxId || !senderMobile}
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Submitting Payment...
                  </>
                ) : (
                  <>Submit Payment for Review</>
                )}
              </button>
            </div>
          )}

          {checkoutStep === 'success' && (
            <div className="text-center space-y-6 py-6">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
                <Clock className="w-10 h-10 text-amber-600" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Payment Under Review</h3>
                <p className="text-slate-600 text-sm max-w-sm mx-auto leading-relaxed">
                  Your payment has been submitted successfully. It is under review. You will receive access after the administrator approves your payment.
                </p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left space-y-2 text-sm max-w-sm mx-auto">
                <div className="flex justify-between">
                  <span className="font-bold text-slate-500">Order Ref:</span>
                  <span className="font-mono font-bold text-slate-900">{paymentResult?.orderRef}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-slate-500">Plan:</span>
                  <span className="font-bold text-slate-900">{selectedPlan?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-slate-500">Status:</span>
                  <span className="font-bold text-amber-600">Pending Verification</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-full max-w-sm mx-auto py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold rounded-xl shadow-lg transition-all"
              >
                Return to Dashboard
              </button>
            </div>
          )}

          {checkoutStep === 'failed' && (
            <div className="text-center space-y-6 py-6">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                <AlertTriangle className="w-10 h-10 text-red-600" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Submission Failed</h3>
                <p className="text-slate-600 text-sm">{paymentResult?.message}</p>
              </div>
              <button
                onClick={() => setCheckoutStep('payment')}
                className="w-full max-w-sm mx-auto py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold rounded-xl shadow-lg transition-all"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
