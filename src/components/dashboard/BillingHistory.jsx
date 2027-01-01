import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCardIcon, CheckmarkBadge02Icon, CancelCircleIcon, Clock01Icon } from 'hugeicons-react';

const BillingHistory = () => {
  const [billingHistory] = useState([
    {
      id: 'inv_101',
      date: new Date().toISOString(),
      amount: 79.0,
      plan: 'Business Plan',
      status: 'completed',
      paymentMethod: 'Credit Card (•••• 4242)'
    }
  ]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckmarkBadge02Icon className="w-4 h-4 text-emerald-500" />;
      case 'failed':
        return <CancelCircleIcon className="w-4 h-4 text-red-500" />;
      case 'pending':
        return <Clock01Icon className="w-4 h-4 text-amber-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="p-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mb-2">
          Billing History
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
          View your past invoices, receipts, and payment transactions.
        </p>
      </motion.div>

      <div className="bg-slate-50/70 dark:bg-[#0a1122] backdrop-blur-sm border border-slate-200 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-[#070c18]">
                <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Date</th>
                <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Amount</th>
                <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Plan</th>
                <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Status</th>
                <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Payment Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60">
              {billingHistory.map((payment) => (
                <tr key={payment.id} className="hover:bg-slate-100/40 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 text-xs font-medium text-slate-700 dark:text-slate-300">
                    {new Date(payment.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </td>
                  <td className="px-6 py-4 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    ${payment.amount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-700 dark:text-slate-300">
                    {payment.plan}
                  </td>
                  <td className="px-6 py-4 text-xs">
                    <div className="flex items-center gap-1.5">
                      {getStatusIcon(payment.status)}
                      <span className={`capitalize font-medium ${
                        payment.status === 'completed' ? 'text-emerald-600 dark:text-emerald-400' :
                        payment.status === 'failed' ? 'text-red-600 dark:text-red-400' :
                        'text-amber-600 dark:text-amber-400'
                      }`}>
                        {payment.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-600 dark:text-slate-400 font-mono">
                    {payment.paymentMethod}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BillingHistory;
