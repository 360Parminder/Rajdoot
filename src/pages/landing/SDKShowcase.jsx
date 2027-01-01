import React, { useState } from 'react';
import { motion as Motion } from 'motion/react';
import { 
  Code2, 
  Copy, 
  Check, 
  Terminal, 
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const sdkTabs = [
  {
    id: 'node',
    name: 'Node.js / TS',
    tag: 'TypeScript 5.0+',
    installCmd: 'npm i @rajdoot/sdk',
    code: `import { Rajdoot } from '@rajdoot/sdk';

const rajdoot = new Rajdoot({
  apiKey: process.env.RAJDOOT_API_KEY
});

// Dispatch sub-second OTP with automated DLT matching
const result = await rajdoot.otp.send({
  recipient: '+919876543210',
  otpLength: 6,
  senderId: 'RAJDT',
  expirySeconds: 300
});

console.log(\`Delivered via \${result.carrier} in \${result.latency_ms}ms\`);`
  },
  {
    id: 'python',
    name: 'Python',
    tag: 'Async FastAPI / Celery',
    installCmd: 'pip install rajdoot-sdk',
    code: `from rajdoot import RajdootClient

client = RajdootClient(api_key="rjd_live_sec_8a39...")

# Asynchronous message delivery with auto-retry
response = await client.messages.send_async(
    recipient="+919876543210",
    message="Your order #ORD-9842 has been dispatched.",
    sender_id="RAJDT",
    route="priority-transactional"
)

print(f"Message Status: {response.status} (ACK {response.latency_ms}ms)")`
  },
  {
    id: 'go',
    name: 'Go',
    tag: 'Goroutine Safe',
    installCmd: 'go get github.com/360Parminder/Rajdoot/sdk/go',
    code: `package main

import (
    "context"
    "fmt"
    "github.com/360Parminder/Rajdoot/sdk/go"
)

func main() {
    client := rajdoot.NewClient("rjd_api_id", "rjd_api_key")
    
    resp, err := client.OTP.Send(context.Background(), &rajdoot.SendOTPRequest{
        Recipient: "+919876543210",
        OTPLength: 6,
    })
    fmt.Printf("Delivered: %s (Latency: %dms)\\n", resp.ID, resp.LatencyMs)
}`
  },
  {
    id: 'webhook',
    name: 'Webhooks',
    tag: 'HMAC-SHA256',
    installCmd: 'x-rajdoot-signature verification',
    code: `// Express.js Webhook Receiver with HMAC validation
app.post('/api/webhooks/rajdoot', (req, res) => {
  const signature = req.headers['x-rajdoot-signature'];
  const isValid = rajdoot.webhooks.verifySignature(
    req.body, 
    signature, 
    process.env.RAJDOOT_WEBHOOK_SECRET
  );

  if (!isValid) return res.status(401).send('Invalid signature');

  const { event, message_id, handset_ack_at } = req.body;
  console.log(\`Received \${event} for \${message_id} at \${handset_ack_at}\`);
  res.status(200).json({ received: true });
});`
  }
];

const SDKShowcase = () => {
  const [activeTabId, setActiveTabId] = useState('node');
  const [copied, setCopied] = useState(false);

  const activeTab = sdkTabs.find(t => t.id === activeTabId) || sdkTabs[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeTab.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Text & Capabilities (5 cols) */}
        <div className="lg:col-span-5 text-left">
          <span className="inline-block text-[11px] font-mono font-bold tracking-wider text-sky-600 dark:text-sky-400 uppercase mb-3 px-2.5 py-1 rounded bg-gradient-to-r from-sky-50 via-sky-50/80 to-transparent dark:from-sky-950/80 dark:via-sky-950/40 dark:to-transparent border border-sky-200 dark:border-sky-800">
            NATIVE DEVELOPER CLIENTS
          </span>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-4">
            Integrate with <span className="bg-gradient-to-r from-sky-500 to-blue-500 dark:from-sky-300 dark:to-sky-400 bg-clip-text text-transparent">3 lines of code</span> in your favorite stack.
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            Lightweight, battle-tested client libraries engineered with native type definitions, automatic connection pooling, and built-in exponential backoff retries.
          </p>

          <div className="space-y-3 mb-8">
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>Full TypeScript typings with strict autocomplete for all request parameters</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>Built-in idempotency keys to prevent duplicate billing during network timeouts</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>Automatic cryptographic HMAC signature verification helpers for webhooks</span>
            </div>
          </div>

          <Link to="/docs">
            <Motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white shadow-md shadow-sky-500/25 transition-all cursor-pointer"
            >
              <span>Explore SDK Documentation</span>
              <ArrowRight size={14} />
            </Motion.button>
          </Link>
        </div>

        {/* Right Column: Pure Code Interactive Component (7 cols) - NO IMAGES */}
        <div className="lg:col-span-7 relative">
          
          {/* Luminous aura perimeter wrapping around the blue code window */}
          <div className="absolute -inset-2 bg-gradient-to-r from-sky-500/20 via-blue-600/10 to-sky-400/20 rounded-[28px] blur-xl opacity-75 pointer-events-none -z-10" />

          <div className="p-[1px] rounded-2xl md:rounded-3xl bg-gradient-to-b from-sky-500/35 via-sky-500/10 to-transparent shadow-xl">
            <div className="relative rounded-2xl md:rounded-3xl bg-[#080d19] dark:bg-[#040711] border border-slate-800/80 overflow-hidden text-left">
              
              {/* Top Bar: Tabs & Copy Action */}
              <div className="bg-[#0e1424] border-b border-slate-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                
                {/* Language Switcher Tabs */}
                <div className="flex items-center gap-1 bg-[#060912] p-1 rounded-lg border border-slate-800">
                  {sdkTabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                        activeTabId === tab.id
                          ? 'bg-gradient-to-r from-sky-500 to-sky-600 text-white shadow-xs'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {tab.name}
                    </button>
                  ))}
                </div>

              {/* Copy Code Button */}
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors cursor-pointer"
              >
                {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {/* Install Command Banner */}
            <div className="bg-[#070b14] px-4 py-2 border-b border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <Terminal size={13} className="text-slate-400" />
                <span className="text-slate-200 font-semibold">{activeTab.installCmd}</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                {activeTab.tag}
              </span>
            </div>

            {/* Code Body */}
            <div className="p-5 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto min-h-[220px]">
              <pre className="whitespace-pre">
                <code>{activeTab.code}</code>
              </pre>
            </div>

            {/* Telemetry Footer */}
            <div className="bg-[#070b14] border-t border-slate-800/80 px-4 py-2.5 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Zero External Dependencies · 14kB Gzipped</span>
              </span>
              <span className="text-slate-500">MIT Licensed</span>
            </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SDKShowcase;
