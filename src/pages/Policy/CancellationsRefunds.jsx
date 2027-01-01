import React, { useState } from 'react';
import { Clock01Icon, CheckmarkBadge01Icon, CancelCircleIcon, CreditCardIcon, Alert01Icon, InformationCircleIcon, LinkSquare01Icon } from 'hugeicons-react';
import { motion, AnimatePresence } from 'framer-motion';
import useMessageCard from '../../hooks/useMessageCard';
import MessageCard from '../../components/Card/MessageCard';
import { useAuth } from '../../hooks/useAuth';

const CancellationsRefunds = () => {
    const {user}=useAuth();
  const { message: messageCard, showMessage, setMessage: setMessageState } = useMessageCard();
  const [activeTab, setActiveTab] = useState('refund');
  const [refundReason, setRefundReason] = useState('');
  const [cancelPlanId, setCancelPlanId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Mock user data - replace with actual data from your app
  

  const handleRefundRequest = (e) => {
    e.preventDefault();
    if (!refundReason.trim()) {
      showMessage("Error", "Please provide a reason for your refund request", "error");
      return;
    }

    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      showMessage(
        "Refund Request Submitted", 
        "Your refund request has been received. We'll process it within 3-5 business days.", 
        "success"
      );
      setRefundReason('');
      setIsProcessing(false);
    }, 1500);
  };

  const handlePlanCancellation = (planId) => {
    const plan = userPlans.find(p => p.id === planId);
    if (!plan || !plan.canCancel) return;

    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      showMessage(
        "Plan Cancellation", 
        `Your ${plan.name} plan will not renew after ${plan.nextBillingDate}. You'll continue to have access until then.`,
        "success"
      );
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <div className="p-6">
      {messageCard && (
        <MessageCard
          title={messageCard.title}
          message={messageCard.message}
          type={messageCard.type}
          onClose={() => setMessageState(null)}
        />
      )}

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mb-2">
          Cancellations & Refunds
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
          Manage your plan cancellations and request refunds for services not received
        </p>
      </motion.div>

      <div className="bg-slate-50/70 dark:bg-[#0a1122] backdrop-blur-sm border border-slate-200 dark:border-slate-800/80 rounded-2xl overflow-hidden mb-8 shadow-xs">
        <div className="flex border-b border-slate-200 dark:border-slate-800">
          <button
            className={`flex-1 py-3 px-4 text-center text-sm font-medium transition-colors ${activeTab === 'refund' ? 'text-sky-600 dark:text-sky-400 border-b-2 border-sky-500 font-semibold' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
            onClick={() => setActiveTab('refund')}
          >
            Request Refund
          </button>
          <button
            className={`flex-1 py-3 px-4 text-center text-sm font-medium transition-colors ${activeTab === 'cancel' ? 'text-sky-600 dark:text-sky-400 border-b-2 border-sky-500 font-semibold' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
            onClick={() => setActiveTab('cancel')}
          >
            Cancel Plan
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'refund' ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                <CreditCardIcon className="w-5 h-5 text-sky-500" />
                Request a Refund
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                You may request a refund if you've been charged but didn't receive the service. 
                Refunds are processed within 3-5 business days.
              </p>

              <div className="bg-slate-100/70 dark:bg-[#070c18] border border-slate-200 dark:border-slate-800 rounded-xl p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Alert01Icon className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200 mb-1">Refund Policy</h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      Refunds are only available for payments where the service wasn't provided. 
                      Already consumed services or partially used plans are not eligible for refunds.
                    </p>
                    <a 
                      href="https://merchant.razorpay.com/policy/Pb5NdiUQ3s3IUU/refund" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sky-600 dark:text-sky-400 hover:underline text-xs sm:text-sm font-medium flex items-center gap-1 mt-2 transition-colors"
                    >
                      View complete refund policy <LinkSquare01Icon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <form onSubmit={handleRefundRequest}>
                <div className="mb-6">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Reason for Refund
                  </label>
                  <textarea
                    className="w-full bg-slate-50 dark:bg-[#070c18] border border-slate-200 dark:border-slate-800 rounded-xl py-2.5 px-4 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 transition-all min-h-[120px] text-sm"
                    placeholder="Please explain why you're requesting a refund..."
                    value={refundReason}
                    onChange={(e) => setRefundReason(e.target.value)}
                    required
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  disabled={isProcessing}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white py-2.5 px-6 rounded-xl font-semibold text-sm shadow-xs transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? (
                    <>
                      <Clock01Icon className="w-4 h-4 animate-pulse" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <CheckmarkBadge01Icon className="w-4 h-4" />
                      <span>Submit Refund Request</span>
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                <CancelCircleIcon className="w-5 h-5 text-red-500" />
                Cancel Subscription Plan
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                You can cancel future renewals of your plan. Your access will continue until the end of the current billing period.
              </p>

              <div className="space-y-4">
                {user?.plan?.plans?.map((plan) => (
                  <div key={plan.id} className="bg-slate-100/70 dark:bg-[#070c18] border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-slate-200 text-sm">{plan.name}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          {user.plan.status === 'active' ? (
                            <>Active until <span className="text-slate-700 dark:text-slate-300 font-medium">{new Date(new Date().setMonth(new Date(plan.expiryDate).getMonth() + 1)).toLocaleDateString('en-US', { month: 'short', day: 'numeric',year:'numeric' })}</span></>
                          ) : plan.status === 'pending_cancellation' ? (
                            <>Will expire on <span className="text-slate-700 dark:text-slate-300 font-medium">{plan.nextBillingDate}</span></>
                          ) : (
                            <>Expired on <span className="text-slate-700 dark:text-slate-300 font-medium">{plan.nextBillingDate}</span></>
                          )}
                        </p>
                      </div>
                      <div>
                        {plan.canCancel ? (
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handlePlanCancellation(plan.id)}
                            disabled={isProcessing}
                            className="px-3.5 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg text-xs font-semibold transition-colors disabled:opacity-50"
                          >
                            Cancel Plan
                          </motion.button>
                        ) : (
                          <span className="text-xs bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-3 py-1 rounded-full font-medium">
                            {plan.status === 'pending_cancellation' ? 'Cancellation Pending' : 'Not Cancelable'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-slate-100/70 dark:bg-[#070c18] border border-slate-200 dark:border-slate-800 rounded-xl p-4 mt-6">
                <div className="flex items-start gap-3">
                  <InformationCircleIcon className="w-5 h-5 text-sky-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200 mb-1">Cancellation Policy</h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      Cancellations only affect future renewals. You'll maintain full access until the end of your current billing period. 
                      Already active plans cannot be canceled mid-cycle for refunds.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CancellationsRefunds;