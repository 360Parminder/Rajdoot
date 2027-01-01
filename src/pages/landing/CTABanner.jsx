import React, { useState } from 'react';
import { motion as Motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Terminal, 
  Copy, 
  Check, 
  Zap, 
  CheckCircle2 
} from 'lucide-react';

const CTABanner = ({ user }) => {
  const [copied, setCopied] = useState(false);
  const curlCmd = `curl -X POST https://api.rajdoot.com/v1/messages/send-otp \\
  -H "x-api-id: rjd_demo_app" \\
  -H "x-api-key: rjd_live_sec_8a39b4f..." \\
  -d '{"recipient": "+919876543210", "otp_length": 6}'`;

  const handleCopy = () => {
    navigator.clipboard.writeText(curlCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 z-10">
      
      {/* Container with Glowing Sky Aura Perimeter */}
      <Motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        {/* Luminous aura perimeter wrapping around the blue banner */}
        <div className="absolute -inset-3 bg-gradient-to-r from-sky-500/20 via-blue-600/10 to-sky-400/20 rounded-[36px] blur-2xl opacity-75 pointer-events-none -z-10" />

        <div className="p-[1px] rounded-3xl bg-gradient-to-b from-sky-500/40 via-sky-500/15 to-transparent shadow-2xl">
          <div className="relative overflow-hidden rounded-3xl bg-slate-950 dark:bg-[#040711] border border-slate-800/80 p-8 sm:p-12 lg:p-16 text-center shadow-xl">
            <div className="relative z-10 max-w-3xl mx-auto">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-sky-950/80 to-slate-900 border border-sky-800/80 text-sky-300 text-xs font-mono font-semibold uppercase tracking-wider mb-6 shadow-xs">
                <Zap size={12} className="fill-current text-sky-400" />
                <span>Start Building in Under 2 Minutes</span>
              </div>

              {/* Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Zero dropped OTPs. <br />
                <span className="bg-gradient-to-r from-sky-400 via-sky-300 to-blue-400 bg-clip-text text-transparent">
                  Deliver every notification with certainty.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
                Create a free developer account to get instant API keys, 100 free test credits, and test our multi-carrier fallback in your local environment.
              </p>

              {/* Interactive Terminal Quickstart Snippet */}
              <div className="mb-8 max-w-xl mx-auto rounded-xl bg-[#03060c] border border-slate-800 p-3 sm:p-4 text-left font-mono text-xs shadow-inner">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-slate-400 text-[11px]">
                  <div className="flex items-center gap-2">
                    <Terminal size={13} className="text-sky-400" />
                    <span>Quickstart API Call</span>
                  </div>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    title="Copy curl command"
                  >
                    {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="text-slate-300 overflow-x-auto whitespace-pre leading-relaxed">
                  <code>{curlCmd}</code>
                </pre>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-6">
                <Link to={user ? '/dashboard' : '/register'}>
                  <Motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-2 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white font-semibold text-base px-8 py-3.5 rounded-xl shadow-lg shadow-sky-500/25 transition-all cursor-pointer"
                  >
                    <span>{user ? 'Go to Developer Dashboard' : 'Get Free API Keys'}</span>
                    <ArrowRight size={17} />
                  </Motion.button>
                </Link>

                <Link to="/docs">
                  <Motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-semibold text-base px-7 py-3.5 rounded-xl transition-all cursor-pointer"
                  >
                    <span>Read API Documentation</span>
                  </Motion.button>
                </Link>
              </div>

              {/* Micro trust indicators */}
              <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={13} className="text-emerald-400" />
                  <span>100 Free Credits</span>
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={13} className="text-emerald-400" />
                  <span>No Credit Card Required</span>
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={13} className="text-emerald-400" />
                  <span>Instant Sandbox Key</span>
                </span>
              </div>

            </div>
          </div>
        </div>
      </Motion.div>

    </section>
  );
};

export default CTABanner;
