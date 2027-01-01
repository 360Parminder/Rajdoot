import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Terminal, 
  Copy, 
  Check, 
  Play, 
  ShieldCheck, 
  Zap, 
  Smartphone,
  CheckCircle2,
  ChevronRight,
  Radio
} from 'lucide-react';

const HeroSection = ({ user }) => {
  // Playground state
  const [selectedEndpoint, setSelectedEndpoint] = useState('otp'); // 'otp' | 'sms' | 'verify'
  const [selectedLang, setSelectedLang] = useState('node'); // 'curl' | 'node' | 'python' | 'go'
  const [phoneNumber, setPhoneNumber] = useState('+91 98765 43210');
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedOtp, setCopiedOtp] = useState(false);

  // Execution simulation state
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionStep, setExecutionStep] = useState(null);
  const [latencyMs, setLatencyMs] = useState(342);
  const [receivedNotification, setReceivedNotification] = useState(true);
  const [otpCode, setOtpCode] = useState('492015');

  // Trigger simulated request
  const handleExecute = () => {
    if (isExecuting) return;
    setIsExecuting(true);
    setReceivedNotification(false);
    setExecutionStep('connecting');

    const randomLatency = Math.floor(Math.random() * (420 - 280 + 1)) + 280;
    setLatencyMs(randomLatency);

    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setOtpCode(newOtp);

    setTimeout(() => {
      setExecutionStep('dlt');
      setTimeout(() => {
        setExecutionStep('carrier');
        setTimeout(() => {
          setExecutionStep('done');
          setIsExecuting(false);
          setReceivedNotification(true);
        }, 180);
      }, 180);
    }, 180);
  };

  const getCodeSnippet = () => {
    if (selectedEndpoint === 'otp') {
      if (selectedLang === 'curl') {
        return `curl -X POST https://api.rajdoot.com/v1/messages/send-otp \\
  -H "x-api-id: rjd_app_90f2b" \\
  -H "x-api-key: rjd_live_sec_8a39b4f..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "recipient": "${phoneNumber.replace(/\s+/g, '')}",
    "otp_length": 6,
    "expiry_seconds": 300,
    "sender_id": "RAJDT"
  }'`;
      }
      if (selectedLang === 'node') {
        return `import { Rajdoot } from '@rajdoot/sdk';

const rajdoot = new Rajdoot({
  apiId: process.env.RAJDOOT_API_ID,
  apiKey: process.env.RAJDOOT_API_KEY
});

const dispatch = await rajdoot.otp.send({
  recipient: '${phoneNumber.replace(/\s+/g, '')}',
  otpLength: 6,
  expirySeconds: 300,
  dltTemplateId: '1707168920194832'
});

console.log('Dispatched in ' + dispatch.latency_ms + 'ms:', dispatch.id);`;
      }
      if (selectedLang === 'python') {
        return `from rajdoot import RajdootClient

client = RajdootClient(
    api_id="rjd_app_90f2b",
    api_key="rjd_live_sec_8a39b4f..."
)

response = client.otp.send(
    recipient="${phoneNumber.replace(/\s+/g, '')}",
    otp_length=6,
    expiry_seconds=300
)

print(f"OTP Delivered: {response.message_id} in {response.latency_ms}ms")`;
      }
      if (selectedLang === 'go') {
        return `package main

import (
  "context"
  "fmt"
  "github.com/rajdoot/rajdoot-go"
)

func main() {
  client := rajdoot.NewClient("rjd_app_90f2b", "rjd_live_sec_8a39b4f...")
  res, err := client.OTP.Send(context.Background(), &rajdoot.SendOTPRequest{
    Recipient: "${phoneNumber.replace(/\s+/g, '')}",
    OTPLength: 6,
  })
  fmt.Printf("Delivered ID: %s in %dms\\n", res.ID, res.LatencyMs)
}`;
      }
    } else if (selectedEndpoint === 'sms') {
      if (selectedLang === 'node') {
        return `import { Rajdoot } from '@rajdoot/sdk';

const rajdoot = new Rajdoot({ apiKey: process.env.RAJDOOT_KEY });

const message = await rajdoot.messages.send({
  recipient: '${phoneNumber.replace(/\s+/g, '')}',
  message: 'Your order #ORD-9842 has been dispatched via BlueDart Express.',
  senderId: 'RAJDT',
  route: 'priority-transactional'
});`;
      }
      if (selectedLang === 'curl') {
        return `curl -X POST https://api.rajdoot.com/v1/messages/send-message \\
  -H "x-api-id: rjd_app_90f2b" \\
  -H "x-api-key: rjd_live_sec_8a39b4f..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "recipient": "${phoneNumber.replace(/\s+/g, '')}",
    "message": "Order #ORD-9842 is out for delivery.",
    "sender_id": "RAJDT"
  }'`;
      }
      if (selectedLang === 'python') {
        return `from rajdoot import RajdootClient

client = RajdootClient(api_key="rjd_live_sec_8a39b4f...")
msg = client.messages.send(
    recipient="${phoneNumber.replace(/\s+/g, '')}",
    message="Order #ORD-9842 is out for delivery.",
    sender_id="RAJDT"
)`;
      }
      if (selectedLang === 'go') {
        return `res, err := client.Messages.Send(ctx, &rajdoot.SendMessageRequest{
    Recipient: "${phoneNumber.replace(/\s+/g, '')}",
    Message:   "Order #ORD-9842 is out for delivery.",
    SenderID:  "RAJDT",
})`;
      }
    } else {
      // verify
      if (selectedLang === 'node') {
        return `const verification = await rajdoot.otp.verify({
  recipient: '${phoneNumber.replace(/\s+/g, '')}',
  otp: '${otpCode}'
});

if (verification.verified) {
  console.log('User authenticated successfully!');
}`;
      }
      return `curl -X POST https://api.rajdoot.com/v1/messages/verify-otp \\
  -H "x-api-id: rjd_app_90f2b" \\
  -H "x-api-key: rjd_live_sec_8a39b4f..." \\
  -d '{"recipient": "${phoneNumber.replace(/\s+/g, '')}", "otp": "${otpCode}"}'`;
    }
    return '';
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(getCodeSnippet());
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyOtp = () => {
    navigator.clipboard.writeText(otpCode);
    setCopiedOtp(true);
    setTimeout(() => setCopiedOtp(false), 2000);
  };

  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center overflow-visible">
      
      {/* Light-forward subtle backdrop with gradient sky aura */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 bg-gradient-to-tr from-sky-500/15 via-blue-600/10 to-sky-400/20 blur-[130px] rounded-full pointer-events-none -z-10" />

      {/* Release Announcement Pill */}
      <Motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-gradient-to-r from-sky-50 via-sky-50/80 to-transparent dark:from-sky-950/80 dark:via-sky-950/40 dark:to-transparent border border-sky-200 dark:border-sky-800/80 mb-7 shadow-xs"
      >
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-gradient-to-r from-sky-500 to-sky-600 text-white font-mono text-[10px] font-bold shadow-xs">
          <Zap size={10} className="fill-current" />
          <span>v2.4 ENGINE</span>
        </div>
        <span className="text-xs font-semibold text-sky-900 dark:text-sky-200">
          Sub-500ms OTP Delivery & Multi-Carrier Failover
        </span>
        <ChevronRight size={13} className="text-sky-500" />
      </Motion.div>

      {/* Main Headline */}
      <Motion.h1
        className="text-4xl sm:text-5xl md:text-5xl lg:text-[66px] font-extrabold tracking-tight text-slate-950 dark:text-white max-w-5xl mx-auto leading-[1.1] mb-6"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        The Messaging & OTP API <br className="hidden sm:inline" />
        built for <span className="bg-gradient-to-r from-sky-500 via-sky-400 to-blue-500 dark:from-sky-300 dark:via-sky-400 dark:to-blue-400 bg-clip-text text-transparent font-black">real-world delivery.</span>
      </Motion.h1>

      {/* Subtitle */}
      <Motion.p
        className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Send OTPs and transactional SMS with multi-carrier routing, DLT template matching, and real-time delivery receipts—all through one straightforward API.
      </Motion.p>

      {/* Action Buttons & Micro-Copy */}
      <Motion.div
        className="flex flex-col items-center mb-12"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
      >
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <Link to={user ? '/dashboard' : '/register'}>
            <Motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 bg-neutral-900 hover:bg-neutral-700 dark:bg-neutral-100 dark:hover:bg-neutral-200 text-white dark:text-neutral-900 font-semibold text-base px-7 py-3.5 transition-colors cursor-pointer"
            >
              <span>{user ? 'Open Developer Dashboard' : 'Get Free API Keys'}</span>
              <ArrowRight size={17} />
            </Motion.button>
          </Link>

          <Link to="/docs">
            <Motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-slate-400 text-slate-800 dark:text-slate-100 font-semibold text-base px-6 py-3.5 rounded-xl shadow-xs transition-all cursor-pointer"
            >
              <Terminal size={17} className="text-slate-500" />
              <span>Read API Docs</span>
            </Motion.button>
          </Link>
        </div>

        {/* Technical Value Badges */}
        <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2.5 flex-wrap justify-center mt-4">
          <div className="flex items-center gap-1">
            <CheckCircle2 size={13} className="text-emerald-600 dark:text-emerald-400" />
            <span>100 Free Test Credits</span>
          </div>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <div className="flex items-center gap-1">
            <CheckCircle2 size={13} className="text-emerald-600 dark:text-emerald-400" />
            <span>Instant Sandbox Keys</span>
          </div>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <div className="flex items-center gap-1">
            <CheckCircle2 size={13} className="text-emerald-600 dark:text-emerald-400" />
            <span>No Credit Card Required</span>
          </div>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <div className="flex items-center gap-1">
            <CheckCircle2 size={13} className="text-emerald-600 dark:text-emerald-400" />
            <span>TRAI DLT Whitelisted</span>
          </div>
        </div>
      </Motion.div>

      {/* =========================================================================
          THE INTERACTIVE HERO PLAYGROUND: LIVE API CONSOLE + SMARTPHONE SIMULATOR
          ========================================================================= */}
      <Motion.div
        className="w-full max-w-6xl relative mx-auto text-left"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
      >
        {/* Soft glowing aura area wrapping around the blue console width */}
        <div className="absolute -inset-2 bg-gradient-to-r from-sky-500/20 via-blue-600/10 to-sky-400/20 rounded-[32px] blur-2xl opacity-75 pointer-events-none -z-10" />

        <div className="p-[1px] rounded-2xl md:rounded-3xl bg-gradient-to-b from-sky-500/35 via-sky-500/15 to-transparent shadow-2xl">
          <div className="bg-[#080d19] dark:bg-[#050811] rounded-2xl md:rounded-3xl overflow-hidden border border-slate-800/80">
          
          {/* Top Bar: Mac window controls + Endpoint Selector + Language selector */}
          <div className="bg-[#0e1524] border-b border-slate-800/80 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            
            {/* Left: Window Dots & Endpoint switcher */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <div className="w-2 h-2 bg-neutral-500" />
                <div className="w-2 h-2 bg-neutral-700" />
                <div className="w-2 h-2 bg-neutral-900 dark:bg-neutral-300" />
              </div>

              {/* Endpoint Tabs */}
              <div className="flex items-center gap-1 bg-[#060a12] p-1 rounded-lg border border-slate-800">
                <button
                  onClick={() => setSelectedEndpoint('otp')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                    selectedEndpoint === 'otp'
                      ? 'bg-sky-500 text-white shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Send OTP
                </button>
                <button
                  onClick={() => setSelectedEndpoint('sms')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                    selectedEndpoint === 'sms'
                      ? 'bg-sky-500 text-white shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Send SMS
                </button>
                <button
                  onClick={() => setSelectedEndpoint('verify')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                    selectedEndpoint === 'verify'
                      ? 'bg-sky-500 text-white shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Verify OTP
                </button>
              </div>
            </div>

            {/* Right: Language Switcher & Copy Code */}
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-[#060a12] p-0.5 rounded-lg border border-slate-800 font-mono text-[11px]">
                {['node', 'python', 'curl', 'go'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setSelectedLang(lang)}
                    className={`px-2.5 py-1 rounded capitalize transition-colors cursor-pointer ${
                      selectedLang === lang
                        ? 'bg-slate-800 text-white font-semibold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {lang === 'node' ? 'Node.js' : lang}
                  </button>
                ))}
              </div>

              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors cursor-pointer"
                title="Copy Code"
              >
                {copiedCode ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                <span className="hidden sm:inline">{copiedCode ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Console Grid: Left Code & Controls + Right Live Mobile Simulation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-800/80">
            
            {/* Left: Code Editor & Dispatch Trigger (7 cols) */}
            <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-5 bg-[#090d18]">
              
              {/* Target Phone Input Strip with Live Edit */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#060912] border border-slate-800/80">
                <div className="flex items-center gap-2">
                  <Smartphone size={15} className="text-slate-400" />
                  <span className="text-xs font-mono text-slate-400">Test Recipient:</span>
                  <input
                    type="text"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="font-mono text-xs text-white bg-slate-900 border border-slate-700 rounded px-2 py-0.5 w-36 focus:outline-none focus:border-slate-500"
                  />
                </div>
                <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>DLT Header: AD-RAJDT</span>
                </div>
              </div>

              {/* Code Display Area */}
              <div className="relative font-mono text-xs leading-relaxed overflow-x-auto p-4 rounded-xl bg-[#050810] border border-slate-900 text-slate-300 min-h-[190px]">
                <pre className="whitespace-pre">
                  <code>{getCodeSnippet()}</code>
                </pre>
              </div>

              {/* Interactive Execution Footer & Button */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/60">
                <div className="flex items-center gap-3">
                  <Motion.button
                    onClick={handleExecute}
                    disabled={isExecuting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                      isExecuting
                        ? 'bg-slate-800 text-slate-300 cursor-wait'
                        : 'bg-white text-slate-950 hover:bg-slate-200 dark:bg-sky-500 dark:text-white dark:hover:bg-sky-400 shadow-sm'
                    }`}
                  >
                    {isExecuting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-slate-400 border-t-white rounded-full animate-spin" />
                        <span>Transmitting SMPP...</span>
                      </>
                    ) : (
                      <>
                        <Play size={14} className="fill-current" />
                        <span>Run Test Dispatch</span>
                      </>
                    )}
                  </Motion.button>

                  <span className="text-xs font-mono text-slate-400">
                    Press to simulate live carrier delivery
                  </span>
                </div>

                {/* Execution Step Status */}
                <div className="flex items-center gap-2 text-xs font-mono">
                  {executionStep === 'connecting' && (
                    <span className="text-amber-400">1. Connecting Gateway...</span>
                  )}
                  {executionStep === 'dlt' && (
                    <span className="text-slate-300">2. DLT Verified...</span>
                  )}
                  {executionStep === 'carrier' && (
                    <span className="text-sky-400">3. Carrier Handoff...</span>
                  )}
                  {executionStep === 'done' && (
                    <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                      <CheckCircle2 size={13} />
                      <span>Delivered in {latencyMs}ms</span>
                    </span>
                  )}
                  {!executionStep && (
                    <span className="text-slate-500">Ready for dispatch</span>
                  )}
                </div>
              </div>

            </div>

            {/* Right: Live Simulated Smartphone Display (5 cols) */}
            <div className="lg:col-span-5 p-6 bg-[#070b15] dark:bg-[#03060d] flex flex-col items-center justify-center relative overflow-hidden">
              
              {/* Subtle ambient handset aura */}
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/15 via-blue-600/10 to-transparent blur-2xl pointer-events-none" />

              <div className="w-full flex items-center justify-between mb-3 text-xs text-slate-400 relative z-10">
                <div className="flex items-center gap-1.5 font-mono">
                  <Radio size={13} className="text-sky-400" />
                  <span>Real-Time Handset Preview</span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400">Airtel VoLTE / Jio 5G</span>
              </div>

              {/* Smartphone Outer Shell */}
              <div className="w-full max-w-[285px] h-[365px] rounded-[36px] bg-[#000000] border-4 border-slate-700/80 shadow-[0_0_40px_rgba(14,165,233,0.18)] relative overflow-hidden flex flex-col justify-between p-3 select-none z-10">
                
                {/* Dynamic Island */}
                <div className="mx-auto w-24 h-5 bg-black rounded-full border border-slate-800 flex items-center justify-center gap-2 z-20">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800" />
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                </div>

                {/* Handset Top Status Bar */}
                <div className="flex justify-between items-center px-4 text-[10px] text-white/80 font-mono mt-1">
                  <span>9:41</span>
                  <div className="flex items-center gap-1">
                    <span>5G</span>
                    <div className="w-4 h-2 border border-white/60 rounded-xs p-0.5 flex items-center">
                      <div className="h-full w-full bg-white rounded-2xs" />
                    </div>
                  </div>
                </div>

                {/* Lock Screen Time Display */}
                <div className="text-center my-auto">
                  <div className="text-3xl font-extralight text-white tracking-tight">09:41</div>
                  <div className="text-[10px] text-slate-400 font-medium">Tuesday, November 14</div>
                </div>

                {/* Animated Incoming SMS Notification Banner */}
                <AnimatePresence>
                  {receivedNotification && (
                    <Motion.div
                      initial={{ opacity: 0, y: -25, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      className="w-full bg-slate-900/95 backdrop-blur-xl border border-slate-700 rounded-2xl p-3 shadow-xl mb-4 text-left"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-1.5">
                          <div className="w-4 h-4 rounded-md bg-slate-800 flex items-center justify-center text-[9px] text-white font-bold">
                            R
                          </div>
                          <span className="text-[11px] font-bold text-white tracking-tight">MESSAGES · AD-RAJDT</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">now</span>
                      </div>

                      <p className="text-[11px] text-slate-200 leading-snug mb-2 font-sans">
                        {selectedEndpoint === 'otp' ? (
                          <>
                            Your Rajdoot verification code is <strong className="text-white font-mono bg-slate-800 px-1 py-0.5 rounded border border-slate-700">{otpCode}</strong>. Valid for 5 minutes. Do not share.
                          </>
                        ) : selectedEndpoint === 'sms' ? (
                          <>
                            Order #ORD-9842 has been dispatched. Track in real-time at rajdoot.pro/t/9842.
                          </>
                        ) : (
                          <>
                            Authentication verified successfully for session #9841.
                          </>
                        )}
                      </p>

                      {/* Interactive Copy Code Micro-pill */}
                      {selectedEndpoint === 'otp' && (
                        <div className="flex items-center justify-between pt-1 border-t border-slate-800">
                          <span className="text-[9px] text-emerald-400 font-mono">Delivered in {latencyMs}ms</span>
                          <button
                            onClick={handleCopyOtp}
                            className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] font-semibold text-white transition-colors cursor-pointer"
                          >
                            {copiedOtp ? <Check size={11} /> : <Copy size={11} />}
                            <span>{copiedOtp ? 'Copied' : 'Copy Code'}</span>
                          </button>
                        </div>
                      )}
                    </Motion.div>
                  )}
                </AnimatePresence>

                {/* Handset Home Indicator */}
                <div className="w-20 h-1 bg-white/40 rounded-full mx-auto mb-1" />
              </div>

              {/* Carrier Route Confirmation */}
              <div className="mt-3 flex items-center gap-2 text-[11px] font-mono text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Routed via SMPP Bind #4 · ACK Received</span>
              </div>
            </div>

          </div>

          {/* Bottom Live Telemetry Footer Bar */}
          <div className="bg-[#080b14] border-t border-slate-800 px-6 py-3 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-4 flex-wrap">
              <span className="flex items-center gap-1.5">
                <span className="text-slate-400">Status:</span>
                <span className="text-emerald-400 font-semibold">200 OK</span>
              </span>
              <span className="hidden sm:inline text-slate-700">|</span>
              <span className="flex items-center gap-1.5">
                <span className="text-slate-400">Response Latency:</span>
                <span className="text-white">{latencyMs}ms</span>
              </span>
              <span className="hidden sm:inline text-slate-700">|</span>
              <span className="flex items-center gap-1.5">
                <span className="text-slate-400">Routing:</span>
                <span className="text-white">Smart Primary (Airtel FastTrack)</span>
              </span>
            </div>

            <div className="flex items-center gap-2 text-slate-400">
              <ShieldCheck size={14} className="text-sky-400" />
              <span>AES-256 GCM Encrypted</span>
            </div>
          </div>

        </div>
        </div>
      </Motion.div>

      {/* Direct Telecommunication Routes Strip */}
      <Motion.div
        className="w-full max-w-5xl mt-14 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-left"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.45 }}
      >
        <div className="max-w-md">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Carrier-Grade Direct Telecommunication Routes
            </h4>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Direct SS7 and SMPP binds with tier-1 telecom providers. Zero intermediary reseller latency.
          </p>
        </div>

        {/* Real Telecom Gateways list */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <span className="w-2 h-2 rounded-full bg-slate-500" />
            <span className="font-semibold text-slate-800 dark:text-slate-200">Airtel Direct Bind</span>
            <span className="text-emerald-500 font-bold">290ms</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <span className="w-2 h-2 rounded-full bg-slate-500" />
            <span className="font-semibold text-slate-800 dark:text-slate-200">Jio 5G Priority</span>
            <span className="text-emerald-500 font-bold">310ms</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <span className="w-2 h-2 rounded-full bg-slate-500" />
            <span className="font-semibold text-slate-800 dark:text-slate-200">Vi Telecommunications</span>
            <span className="text-emerald-500 font-bold">380ms</span>
          </div>
        </div>
      </Motion.div>

    </section>
  );
};

export default HeroSection;
