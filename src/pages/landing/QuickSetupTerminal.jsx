import React, { useState } from 'react';
import { motion as Motion } from 'motion/react';
import { 
  Terminal, 
  Play, 
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const QuickSetupTerminal = ({ user }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(3);

  const handleRunDemo = () => {
    setIsRunning(true);
    setCurrentStep(0);

    setTimeout(() => {
      setCurrentStep(1);
      setTimeout(() => {
        setCurrentStep(2);
        setTimeout(() => {
          setCurrentStep(3);
          setIsRunning(false);
        }, 350);
      }, 300);
    }, 250);
  };

  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Interactive Terminal (7 cols) - NO IMAGES */}
        <div className="lg:col-span-7 lg:order-1 relative">
          
          {/* Luminous aura perimeter wrapping around the blue terminal */}
          <div className="absolute -inset-2 bg-gradient-to-r from-sky-500/20 via-blue-600/10 to-sky-400/20 rounded-[28px] blur-xl opacity-75 pointer-events-none -z-10" />

          <div className="p-[1px] rounded-2xl md:rounded-3xl bg-gradient-to-b from-sky-500/35 via-sky-500/10 to-transparent shadow-xl">
            <div className="rounded-2xl md:rounded-3xl bg-[#080d19] dark:bg-[#040711] border border-slate-800/80 overflow-hidden text-left font-mono">
              
              {/* Terminal Header */}
              <div className="bg-[#0e1424] border-b border-slate-800 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  <span className="ml-2 text-xs text-slate-400 font-mono">bash - dev@local: ~/rajdoot-quickstart</span>
                </div>

                <button
                  onClick={handleRunDemo}
                  disabled={isRunning}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white transition-all cursor-pointer disabled:opacity-50 shadow-xs"
                >
                  {isRunning ? (
                    <>
                      <div className="w-3 h-3 border-2 border-slate-400 border-t-white rounded-full animate-spin" />
                      <span>Executing...</span>
                    </>
                  ) : (
                    <>
                      <Play size={11} className="fill-current" />
                      <span>Re-run Terminal</span>
                    </>
                  )}
                </button>
              </div>

            {/* Terminal Screen Content */}
            <div className="p-5 text-xs text-slate-300 space-y-4 min-h-[260px] leading-relaxed">
              
              {/* Command 1 */}
              <div>
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="text-emerald-400 font-bold">$</span>
                  <span className="text-white font-semibold">npm install @rajdoot/sdk</span>
                </div>
                {currentStep >= 1 && (
                  <div className="mt-1 text-slate-400 pl-4">
                    <span className="text-emerald-400 font-semibold">✓</span> added 1 package in 210ms (14kB gzipped)
                  </div>
                )}
              </div>

              {/* Command 2 */}
              {currentStep >= 1 && (
                <div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="text-emerald-400 font-bold">$</span>
                    <span className="text-white font-semibold">export RAJDOOT_KEY="rjd_live_sec_8a39b4f..."</span>
                  </div>
                  {currentStep >= 2 && (
                    <div className="mt-1 text-slate-400 pl-4">
                      <span className="text-emerald-400 font-semibold">✓</span> verified credentials for workspace <span className="text-slate-200">webmint-production</span>
                    </div>
                  )}
                </div>
              )}

              {/* Command 3 */}
              {currentStep >= 2 && (
                <div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="text-emerald-400 font-bold">$</span>
                    <span className="text-white font-semibold">npx rajdoot test --to "+919876543210"</span>
                  </div>
                  {currentStep >= 3 && (
                    <div className="mt-2 p-3 rounded-xl bg-[#050810] border border-slate-900 text-[11px] space-y-1">
                      <div className="text-slate-300 font-bold flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>DISPATCHED TO TELECOM ROUTING MESH</span>
                      </div>
                      <div className="text-slate-400">Recipient: <span className="text-white">+91 98765 43210</span> (Jio / Airtel VoLTE)</div>
                      <div className="text-slate-400">DLT Template ID: <span className="text-white">1707168920194832</span> (Auto-matched)</div>
                      <div className="text-emerald-400 font-bold pt-1">
                        ✓ Handset Delivered in 340ms · Status: DELIVRD_ACK
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>

            {/* Terminal Bottom Status */}
            <div className="bg-[#070b14] border-t border-slate-800/80 px-4 py-2 flex items-center justify-between text-[11px] text-slate-400">
              <span>Ready for production traffic</span>
              <span className="text-emerald-400">Exit Code: 0</span>
            </div>

          </div>
          </div>
        </div>

        {/* Right Column: Text & Features (5 cols) */}
        <div className="lg:col-span-5 text-left lg:order-2">
          <span className="inline-block text-[11px] font-mono font-bold tracking-wider text-sky-600 dark:text-sky-400 uppercase mb-3 px-2.5 py-1 rounded bg-gradient-to-r from-sky-50 via-sky-50/80 to-transparent dark:from-sky-950/80 dark:via-sky-950/40 dark:to-transparent border border-sky-200 dark:border-sky-800">
            ZERO TELECOM PAPERWORK
          </span>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-4">
            From zero to live OTP delivery <span className="bg-gradient-to-r from-sky-500 to-blue-500 dark:from-sky-300 dark:to-sky-400 bg-clip-text text-transparent">in under 5 minutes.</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            Never wait weeks for manual telecom aggregator signoffs. Generate your sandbox API key in 30 seconds and verify message routing immediately.
          </p>

          <div className="space-y-3 mb-8">
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>Instant free sandbox provisioned automatically upon account creation</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>Pre-whitelisted DLT templates for instant development without telecom delays</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>Granular team role permissions and seamless API key rotation</span>
            </div>
          </div>

          <Link to={user ? '/dashboard' : '/register'}>
            <Motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white shadow-md shadow-sky-500/25 transition-all cursor-pointer"
            >
              <span>{user ? 'Open Dashboard' : 'Get Started Free'}</span>
              <ArrowRight size={14} />
            </Motion.button>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default QuickSetupTerminal;
