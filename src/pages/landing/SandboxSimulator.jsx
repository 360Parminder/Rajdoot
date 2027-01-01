import React, { useState } from 'react';
import { motion as Motion } from 'motion/react';
import { 
  TestTube2, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  ArrowRight,
  Radio
} from 'lucide-react';
import { Link } from 'react-router-dom';

const mockNumbers = [
  {
    number: '+91 99999 00001',
    scenario: 'Guaranteed Instant Delivery (200 OK)',
    latency: '280ms',
    carrier: 'Airtel Primary SMPP',
    status: 'DELIVRD_ACK',
    type: 'success',
    response: {
      status: 200,
      id: 'msg_sand_90f2b8a1',
      recipient: '+919999900001',
      delivery_status: 'delivered',
      latency_ms: 280,
      carrier_route: 'airtel-tier1-direct',
      dlt_template_matched: true
    }
  },
  {
    number: '+91 99999 00002',
    scenario: 'Telecom Congestion -> Dynamic Failover',
    latency: '410ms',
    carrier: 'Auto-Rerouted to Jio 5G',
    status: 'REROUTED_SUCCESS',
    type: 'warning',
    response: {
      status: 200,
      id: 'msg_sand_90f2b8a2',
      recipient: '+919999900002',
      delivery_status: 'delivered',
      latency_ms: 410,
      primary_carrier_lag: '920ms',
      failover_executed: true,
      failover_carrier: 'jio-5g-priority',
      dlt_template_matched: true
    }
  },
  {
    number: '+91 99999 00003',
    scenario: 'Handset DND / Unreachable Phone (422)',
    latency: '190ms',
    carrier: 'Carrier Handshake Refused',
    status: 'UNDELIV_DND',
    type: 'error',
    response: {
      status: 422,
      error_code: 'ERR_TELECOM_DND_BLOCKED',
      recipient: '+919999900003',
      delivery_status: 'failed',
      details: 'Recipient number registered on National DND Registry',
      suggestion: 'Trigger transactional bypass or WhatsApp OTP fallback'
    }
  }
];

const SandboxSimulator = () => {
  const [selectedMockIndex, setSelectedMockIndex] = useState(0);
  const selectedMock = mockNumbers[selectedMockIndex];

  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Text (5 cols) */}
        <div className="lg:col-span-5 text-left">
          <span className="inline-block text-[11px] font-mono font-bold tracking-wider text-sky-700 dark:text-sky-300 uppercase mb-3 px-2.5 py-1 rounded bg-gradient-to-r from-sky-50 via-sky-50/80 to-transparent dark:from-sky-950/80 dark:via-sky-950/40 dark:to-transparent border border-sky-200 dark:border-sky-800">
            DETERMINISTIC TESTING
          </span>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-4">
            Test edge cases <span className="bg-gradient-to-r from-sky-500 to-blue-500 dark:from-sky-300 dark:to-sky-400 bg-clip-text text-transparent">without burning real credits.</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            Never spam your personal phone or spend money during automated integration tests. Our sandbox provides deterministic phone numbers that simulate every real-world telecom outcome.
          </p>

          <div className="space-y-3 mb-8">
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>Simulate instant handset delivery, carrier timeouts, and DND rejections</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>Mock webhook delivery to test your backend event listeners and retry queues</span>
            </div>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>Zero setup required — active on all developer accounts automatically</span>
            </div>
          </div>

          <Link to="/docs">
            <Motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white shadow-md shadow-sky-500/25 transition-all cursor-pointer"
            >
              <span>Explore Sandbox Documentation</span>
              <ArrowRight size={14} />
            </Motion.button>
          </Link>
        </div>

        {/* Right Column: Interactive Sandbox Control Dashboard (7 cols) - NO IMAGES */}
        <div className="lg:col-span-7 relative">
          
          {/* Luminous aura perimeter wrapping around the blue sandbox dashboard */}
          <div className="absolute -inset-2 bg-gradient-to-r from-sky-500/20 via-blue-600/10 to-sky-400/20 rounded-[28px] blur-xl opacity-75 pointer-events-none -z-10" />

          <div className="p-[1px] rounded-2xl md:rounded-3xl bg-gradient-to-b from-sky-500/35 via-sky-500/10 to-transparent shadow-xl">
            <div className="rounded-2xl md:rounded-3xl bg-[#080d19] dark:bg-[#040711] border border-slate-800/80 overflow-hidden text-left font-mono">
              
              {/* Header */}
              <div className="bg-[#0e1424] border-b border-slate-800 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TestTube2 size={16} className="text-sky-400" />
                <span className="text-xs font-bold text-white">Sandbox Simulator Control Room</span>
              </div>
              <span className="text-[10px] text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 font-semibold">
                SANDBOX ACTIVE
              </span>
            </div>

            {/* Test Numbers Selector */}
            <div className="p-4 bg-[#070b14] border-b border-slate-800/80">
              <span className="text-[11px] text-slate-400 block mb-2 font-semibold">
                Select Deterministic Test Number:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {mockNumbers.map((mock, idx) => {
                  const isSelected = selectedMockIndex === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedMockIndex(idx)}
                      className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-slate-800/90 border-sky-500/60 text-white shadow-xs'
                          : 'bg-[#090d18] border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-white">{mock.number}</span>
                        {mock.type === 'success' && <CheckCircle2 size={12} className="text-emerald-400" />}
                        {mock.type === 'warning' && <AlertTriangle size={12} className="text-amber-400" />}
                        {mock.type === 'error' && <XCircle size={12} className="text-rose-400" />}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">{mock.scenario}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Output Wire Log */}
            <div className="p-4 bg-[#050810] space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-900">
                <span className="flex items-center gap-1.5">
                  <Radio size={13} className="text-sky-400" />
                  <span>Simulated SMPP Gateway Wire Response:</span>
                </span>
                <span className="text-emerald-400 font-bold">{selectedMock.latency}</span>
              </div>

              {/* JSON preview */}
              <div className="p-3.5 rounded-xl bg-[#03050c] border border-slate-900 text-xs text-slate-300 overflow-x-auto">
                <pre>
                  <code>{JSON.stringify(selectedMock.response, null, 2)}</code>
                </pre>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-[#070b14] border-t border-slate-800/80 px-4 py-2 flex items-center justify-between text-[11px] text-slate-400">
              <span>Carrier Handshake: {selectedMock.carrier}</span>
              <span className="font-bold text-slate-300">{selectedMock.status}</span>
            </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SandboxSimulator;
