import React, { useState } from 'react';
import { motion as Motion } from 'motion/react';
import { 
  KeyRound, 
  CreditCard, 
  Package, 
  Plane, 
  ShieldAlert, 
  Sparkles, 
  Copy, 
  Check, 
  Smartphone,
  Hash
} from 'lucide-react';

const templateData = [
  {
    id: 'otp',
    icon: <KeyRound className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
    title: 'Two-Factor Authentication (OTP)',
    category: 'Authentication',
    dltTemplateId: '1707168920194832',
    senderId: 'RAJDT',
    body: 'Your Rajdoot verification code is 492015. Valid for 5 minutes. Do not share this code with anyone.',
    charCount: 96,
    credits: 1,
    variables: ['{otp_code}', '{expiry_mins}']
  },
  {
    id: 'payment',
    icon: <CreditCard className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
    title: 'Payment & Invoice Receipt',
    category: 'Transactional',
    dltTemplateId: '1707168920194833',
    senderId: 'RAJDT',
    body: 'Payment of Rs. 4,999 for Order #ORD-9842 received successfully via UPI. Download invoice at rajdoot.pro/inv/9842.',
    charCount: 114,
    credits: 1,
    variables: ['{amount}', '{order_id}', '{invoice_url}']
  },
  {
    id: 'delivery',
    icon: <Package className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
    title: 'E-Commerce Dispatch & Courier Out',
    category: 'Logistics',
    dltTemplateId: '1707168920194834',
    senderId: 'RAJDT',
    body: 'Your package #PKG-3184 is out for delivery with agent Rohit (Ph: 9876543210). Share delivery OTP 3841 with agent upon receipt.',
    charCount: 132,
    credits: 1,
    variables: ['{pkg_id}', '{agent_name}', '{agent_phone}', '{delivery_otp}']
  },
  {
    id: 'flight',
    icon: <Plane className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
    title: 'Flight & Gate Change Alert',
    category: 'Critical Alerts',
    dltTemplateId: '1707168920194835',
    senderId: 'RAJDT',
    body: 'ALERT: Flight 6E-204 to Mumbai boarding gate has changed to Gate 14B. Boarding starts at 17:45. Please proceed immediately.',
    charCount: 125,
    credits: 1,
    variables: ['{flight_no}', '{destination}', '{gate_no}', '{boarding_time}']
  },
  {
    id: 'security',
    icon: <ShieldAlert className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
    title: 'Suspicious Device Login Alert',
    category: 'Security',
    dltTemplateId: '1707168920194836',
    senderId: 'RAJDT',
    body: 'Security Alert: New login detected to your account from Chrome on macOS (Bengaluru, IN). If this was not you, lock account at rajdoot.pro/sec.',
    charCount: 147,
    credits: 1,
    variables: ['{browser}', '{os}', '{location}', '{lock_url}']
  },
  {
    id: 'magic',
    icon: <Sparkles className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
    title: 'Passwordless Sign-In Link',
    category: 'Authentication',
    dltTemplateId: '1707168920194837',
    senderId: 'RAJDT',
    body: 'Tap to instantly sign in to your Rajdoot workspace: https://rajdoot.pro/auth/token/x8f9a2. Link expires in 10 minutes.',
    charCount: 119,
    credits: 1,
    variables: ['{auth_url}', '{expiry_mins}']
  }
];

const TemplatesSection = () => {
  const [selectedTemplateId, setSelectedTemplateId] = useState('otp');
  const [copied, setCopied] = useState(false);

  const selectedTemplate = templateData.find(t => t.id === selectedTemplateId) || templateData[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedTemplate.body);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 z-10">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/80 text-sky-700 dark:text-sky-300 text-xs font-mono font-semibold uppercase tracking-wider mb-4">
          <Hash size={13} className="text-sky-500" />
          <span>Production Ready Templates</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-4">
          Pre-approved DLT templates <span className="bg-gradient-to-r from-sky-500 to-blue-500 dark:from-sky-300 dark:to-sky-400 bg-clip-text text-transparent">for every workflow.</span>
        </h2>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Skip weeks of telecom registration delays. Use our pre-whitelisted transactional templates or register your own custom sender IDs in minutes.
        </p>
      </div>

      {/* Main Grid: Left Template Selector + Right Live Bubble Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Template Cards (7 cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {templateData.map((tpl) => {
            const isSelected = selectedTemplateId === tpl.id;
            return (
              <Motion.div
                key={tpl.id}
                onClick={() => setSelectedTemplateId(tpl.id)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className={`p-5 rounded-2xl cursor-pointer transition-all duration-150 border text-left flex flex-col justify-between ${
                  isSelected
                    ? 'bg-gradient-to-b from-sky-50 to-white dark:from-[#0d1629] dark:to-[#040711] border-sky-500/80 dark:border-sky-400 shadow-[0_0_20px_rgba(14,165,233,0.15)] ring-1 ring-sky-500/20'
                    : 'bg-white dark:bg-[#070c17] border-slate-200 dark:border-slate-800/80 hover:border-slate-400 dark:hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                      {tpl.icon}
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {tpl.category}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                    {tpl.title}
                  </h4>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {tpl.body}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span>DLT ID: ...{tpl.dltTemplateId.slice(-6)}</span>
                  <span className={isSelected ? 'text-sky-600 dark:text-sky-400 font-bold' : ''}>
                    {tpl.charCount} chars
                  </span>
                </div>
              </Motion.div>
            );
          })}
        </div>

        {/* Right Column: Live Mobile SMS Preview & DLT Metadata (5 cols) with Aura Perimeter */}
        <div className="lg:col-span-5 relative">
          
          {/* Luminous aura perimeter wrapping around the blue handset preview */}
          <div className="absolute -inset-2 bg-gradient-to-r from-sky-500/15 via-blue-600/10 to-transparent rounded-[24px] blur-xl opacity-75 pointer-events-none -z-10" />

          <div className="p-[1px] rounded-2xl bg-gradient-to-b from-sky-500/35 via-sky-500/10 to-transparent shadow-xl">
            <div className="bg-white dark:bg-[#070c17] border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm text-left">
          
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Smartphone size={16} className="text-sky-500" />
              <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-200">
                SMS Handset Preview & DLT Payload
              </span>
            </div>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
            >
              {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
              <span>{copied ? 'Copied' : 'Copy Template'}</span>
            </button>
          </div>

          {/* Simulated SMS Message Bubble */}
          <div className="my-6 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-white shadow-sm relative">
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mb-2">
              <span className="text-sky-400 font-semibold">Header: {selectedTemplate.senderId}</span>
              <span>12:45 PM</span>
            </div>
            <p className="text-sm leading-relaxed font-sans font-medium text-slate-100">
              {selectedTemplate.body}
            </p>
            <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400 font-mono pt-2 border-t border-slate-800">
              <span>Standard GSM 7-bit Encoding</span>
              <span className="text-emerald-400">Delivered ✓</span>
            </div>
          </div>

          {/* DLT Telecommunication Metadata */}
          <div className="space-y-3 pt-2">
            <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
              Telecom Telemetry & Compliance Spec
            </h5>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-400 block mb-0.5">DLT TEMPLATE ID</span>
                <span className="text-slate-800 dark:text-slate-200 font-semibold">{selectedTemplate.dltTemplateId}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-400 block mb-0.5">SENDER ID (HEADER)</span>
                <span className="text-sky-600 dark:text-sky-400 font-semibold">{selectedTemplate.senderId}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-400 block mb-0.5">SMS SEGMENT LENGTH</span>
                <span className="text-slate-800 dark:text-slate-200 font-semibold">{selectedTemplate.charCount} / 160 ({selectedTemplate.credits} Credit)</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-400 block mb-0.5">REGISTRATION STATUS</span>
                <span className="text-emerald-500 font-semibold">Whitelisted & Verified</span>
              </div>
            </div>

            {/* Injected Variables List */}
            <div className="pt-2">
              <span className="text-[11px] font-mono text-slate-400 block mb-1.5">
                Dynamic Variables (Scrubbed on dispatch):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedTemplate.variables.map((v, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300 border border-sky-200/80 dark:border-sky-800/60 text-[11px] font-mono">
                    {v}
                  </span>
                ))}
              </div>
            </div>

          </div>
          </div>
        </div>
        </div>

      </div>

    </section>
  );
};

export default TemplatesSection;
