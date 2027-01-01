import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqData = [
  {
    question: 'How does Rajdoot handle Indian TRAI DLT compliance and entity verification?',
    answer:
      'Rajdoot features an automated DLT compliance engine. You can either link your own registered Principal Entity ID (PE-ID) and custom Sender Headers (like AD-MYBRAND), or leverage Rajdoot\'s pre-approved transactional templates. Our pipeline automatically normalizes dynamic variable parameters before carrier handoff, eliminating compliance rejections completely.'
  },
  {
    question: 'What happens if a telecom carrier (Airtel, Jio, or Vi) experiences downtime or congestion?',
    answer:
      'Rajdoot operates a distributed mesh of direct SMPP 3.4 binds across all major telecom operators. If a carrier route exhibits packet latency above 800ms or fails to return a carrier ACK within 300ms, our dynamic router automatically reroutes the message to a secondary priority route. This ensures 99.98% delivery even during major carrier blackouts.'
  },
  {
    question: 'How do I verify incoming delivery receipt (DLR) webhook signatures in my backend?',
    answer:
      'Every webhook event sent from Rajdoot includes an `x-rajdoot-signature` header containing an HMAC-SHA256 signature calculated with your unique webhook secret. You can verify it with standard crypto libraries in Node.js, Python, or Go in 2 lines of code. We also support automated exponential backoff retries if your endpoint is temporarily unreachable.'
  },
  {
    question: 'Can I send international SMS messages outside India?',
    answer:
      'Yes. While Rajdoot is heavily optimized for zero-drop Indian telecom routing, our API supports international destination numbers across 190+ countries with automatic E.164 phone formatting and country-code auto-detection via global Tier-1 telecom routes.'
  },
  {
    question: 'How does the free Sandbox and deterministic test numbers suite work?',
    answer:
      'Every free developer account comes with 100 test credits and access to deterministic mock numbers (e.g. +91 99999 00001 for instant delivery, +91 99999 00002 for simulated carrier timeout, and +91 99999 00003 for invalid recipient). This lets you test all edge cases and webhooks in local development and CI/CD pipelines without sending real SMS or spending credits.'
  },
  {
    question: 'What are the API rate limits and throughput guarantees?',
    answer:
      'The Sandbox plan allows 10 requests per second. Developer and Pro production plans allow up to 250 and 1,000 requests per second respectively. For enterprise banking or large flash-sale notifications, we offer dedicated SMPP 3.4 TCP binds capable of sustained bursts exceeding 10,000 messages per second.'
  },
  {
    question: 'Can I integrate Rajdoot with Node.js, Python, React, and Go?',
    answer:
      'Yes! We provide official, lightweight SDKs for Node.js/TypeScript, Python, and Go, plus standard REST endpoints compatible with any HTTP client (like axios, fetch, or cURL). Installation takes under 30 seconds with comprehensive TypeScript typings included.'
  }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 z-10" id="faq">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/80 text-sky-700 dark:text-sky-300 text-xs font-mono font-semibold uppercase tracking-wider mb-4">
          <HelpCircle size={13} className="text-sky-500" />
          <span>Developer FAQ & Architecture</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-4">
          Frequently asked <span className="bg-gradient-to-r from-sky-500 to-blue-500 dark:from-sky-300 dark:to-sky-400 bg-clip-text text-transparent">technical questions.</span>
        </h2>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Everything you need to know about our telecommunication infrastructure, DLT rules, and developer SDKs.
        </p>
      </div>

      {/* Accordion List with Micro-Interactions */}
      <div className="space-y-3">
        {faqData.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <Motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`rounded-2xl transition-all duration-150 border overflow-hidden ${
                isOpen
                  ? 'bg-gradient-to-b from-sky-50/50 to-white dark:from-[#0d1629] dark:to-[#040711] border-sky-500/80 dark:border-sky-400 shadow-[0_0_20px_rgba(14,165,233,0.12)]'
                  : 'bg-white/80 dark:bg-[#070c17] border-slate-200 dark:border-slate-800/80 hover:border-slate-400 dark:hover:border-slate-700'
              }`}
            >
              <button
                className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer transition-colors"
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
              >
                <span className={`text-base sm:text-lg font-bold pr-4 transition-colors ${
                  isOpen ? 'text-slate-950 dark:text-white' : 'text-slate-800 dark:text-slate-200'
                }`}>
                  {faq.question}
                </span>

                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${
                  isOpen 
                    ? 'bg-gradient-to-r from-sky-500 to-sky-600 text-white rotate-180 shadow-xs' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}>
                  <ChevronDown size={16} />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <Motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                  >
                    <div className="px-5 sm:px-6 pb-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-4">
                      {faq.answer}
                    </div>
                  </Motion.div>
                )}
              </AnimatePresence>
            </Motion.div>
          );
        })}
      </div>

      {/* Support Micro-Card */}
      <div className="mt-12 p-6 rounded-2xl bg-slate-50 dark:bg-[#070c17] border border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
            Have a custom telecom infrastructure inquiry?
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Our telecom systems engineering team is available 24/7 for custom routing audits and enterprise DLT onboarding.
          </p>
        </div>
        <Link to="/contact">
          <button className="px-4 py-2 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white text-xs font-semibold rounded-xl shadow-xs shadow-sky-500/25 transition-all cursor-pointer whitespace-nowrap">
            Contact Telecom Support
          </button>
        </Link>
      </div>

    </section>
  );
};

export default FAQSection;
