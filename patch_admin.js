const fs = require('fs');
const content = fs.readFileSync('src/components/AdminPortal.tsx', 'utf-8');

const newTxRender = `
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
                                // Also update the student object in studentsDb if needed
                                // Assuming we just set the subscription state for the student locally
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
                        Approve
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
`;

const startIndex = content.indexOf('{/* SUB-TAB CONTENT 5: EASYPAISA TRANSACTIONS */}');
if(startIndex !== -1) {
  const newContent = content.substring(0, startIndex) + newTxRender;
  fs.writeFileSync('src/components/AdminPortal.tsx', newContent);
  console.log('Successfully patched AdminPortal.tsx');
} else {
  console.log('Could not find the target string');
}
