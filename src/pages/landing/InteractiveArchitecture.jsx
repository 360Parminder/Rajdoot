import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { 
  Network, 
  AlertTriangle, 
  RefreshCw, 
  Terminal, 
  ArrowRight
} from 'lucide-react';

const pipelineNodes = [
  {
    id: 'client',
    step: '01',
    name: 'Your Backend API',
    protocol: 'HTTPS / REST',
    latency: '14ms',
    status: 'Operational',
    description: 'Your application issues a POST request to Rajdoot Edge with your API credentials and recipient details.',
    sampleData: {
      endpoint: 'POST /v1/messages/send-otp',
      headers: {
        'x-api-id': 'rjd_app_90f2b',
        'x-api-key': 'rjd_live_sec_8a39b4f...',
        'content-type': 'application/json'
      },
      payload: {
        recipient: '+919876543210',
        otp_length: 6,
        sender_id: 'RAJDT'
      }
    }
  },
  {
    id: 'ingestion',
    step: '02',
    name: 'Rajdoot Edge Ingestion',
    protocol: 'Redis In-Memory',
    latency: '8ms',
    status: 'Active',
    description: 'Instant authentication, token bucket rate-limiting (up to 10k/sec), and idempotency deduplication to prevent duplicate billing.',
    sampleData: {
      auth_check: 'PASS (Bearer token verified)',
      rate_limit: '42/1000 burst tokens remaining',
      idempotency_key: 'idemp_90f2_uniq_4821',
      queue_state: 'dispatched_to_worker_pool'
    }
  },
  {
    id: 'dlt',
    step: '03',
    name: 'DLT Template Matcher',
    protocol: 'Automated RegEx',
    latency: '18ms',
    status: 'Compliant',
    description: 'Auto-maps TRAI DLT Principal Entity ID (PE-ID) and Content Template ID. Scrubs variable placeholders so carriers never reject.',
    sampleData: {
      entity_id: '1701159820194832',
      template_id: '1707168920194832',
      registered_header: 'AD-RAJDT',
      compliance_status: 'WHITELISTED_PASS'
    }
  },
  {
    id: 'routing',
    step: '04',
    name: 'Dynamic Carrier Router',
    protocol: 'SMPP 3.4 Bind',
    latency: '240ms',
    status: 'Multi-Route Active',
    description: 'Probes real-time telemetry across direct carrier binds. Reroutes around telecommunication congestion in <300ms.',
    sampleData: {
      primary_carrier: 'Airtel Direct SMPP (290ms)',
      secondary_carrier: 'Jio 5G FastRoute (310ms)',
      fallback_carrier: 'Vi Enterprise (380ms)',
      health_ping: 'OK (jitter 4ms)'
    }
  },
  {
    id: 'delivery',
    step: '05',
    name: 'Handset & Webhook DLR',
    protocol: 'SS7 / HMAC Webhook',
    latency: '110ms',
    status: 'Delivered',
    description: 'Handset delivery receipt (DLR) received and verified. Signed HMAC-SHA256 webhook event streamed to your backend.',
    sampleData: {
      handset_status: 'DELIVRD_ACK',
      network_mcc_mnc: '404-45 (Airtel)',
      total_latency: '390ms',
      webhook_dispatched: '200 OK (x-rajdoot-signature verified)'
    }
  }
];

const InteractiveArchitecture = () => {
  const [selectedNodeId, setSelectedNodeId] = useState('routing');
  const [simulateFailover, setSimulateFailover] = useState(false);

  const selectedNode = pipelineNodes.find(n => n.id === selectedNodeId) || pipelineNodes[3];

  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 z-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/80 text-sky-700 dark:text-sky-300 text-xs font-mono font-semibold uppercase tracking-wider mb-4 shadow-xs">
          <Network size={13} className="text-sky-500" />
          <span>Routing Architecture</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-4">
          How Rajdoot guarantees sub-500ms delivery.
        </h2>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Inspect the live packet journey from your initial API call through telecom SS7 carrier handshakes to real-time webhook delivery receipts.
        </p>
      </div>

      {/* Interactive Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-[#070c17] border border-slate-200 dark:border-slate-800 shadow-xs mb-8">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Click any node below to inspect internal protocol payloads and headers</span>
        </div>

        {/* Failover Simulator Toggle */}
        <button
          onClick={() => setSimulateFailover(!simulateFailover)}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold font-mono transition-all cursor-pointer ${
            simulateFailover
              ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-slate-400'
          }`}
        >
          <RefreshCw size={13} className={simulateFailover ? 'animate-spin text-amber-500' : ''} />
          <span>{simulateFailover ? 'Congestion Simulated (Rerouted)' : 'Simulate Carrier Failover'}</span>
        </button>
      </div>

      {/* Interactive Pipeline Steps Horizontal Visualizer */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
        {pipelineNodes.map((node) => {
          const isSelected = selectedNodeId === node.id;
          const isRoutingNode = node.id === 'routing';
          
          return (
            <Motion.div
              key={node.id}
              onClick={() => setSelectedNodeId(node.id)}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className={`p-4 rounded-xl cursor-pointer transition-all border text-left flex flex-col justify-between ${
                isSelected
                  ? 'bg-gradient-to-b from-sky-50 to-white dark:from-[#0d1629] dark:to-[#060a15] border-sky-500/80 dark:border-sky-400 shadow-[0_0_20px_rgba(14,165,233,0.15)] ring-1 ring-sky-500/30'
                  : 'bg-white/80 dark:bg-[#070c17] border-slate-200 dark:border-slate-800/80 hover:border-slate-400 dark:hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-bold text-sky-600 dark:text-sky-400">
                    {node.step}
                  </span>
                  <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                    isRoutingNode && simulateFailover
                      ? 'bg-amber-500/20 text-amber-700 dark:text-amber-400 font-bold'
                      : 'bg-sky-50 dark:bg-slate-800 text-sky-700 dark:text-sky-300 font-medium'
                  }`}>
                    {isRoutingNode && simulateFailover ? 'FAILOVER' : node.latency}
                  </span>
                </div>

                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                  {node.name}
                </h4>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400">
                <span>{node.protocol}</span>
                {isSelected && <ArrowRight size={11} className="text-sky-500 dark:text-sky-400" />}
              </div>
            </Motion.div>
          );
        })}
      </div>

      {/* Detailed Node Inspector Panel with Gradient Border & Aura Perimeter */}
      <div className="relative p-[1px] rounded-2xl md:rounded-3xl bg-gradient-to-b from-sky-500/35 via-sky-500/10 to-transparent shadow-xl">
        <div className="bg-[#080d19] dark:bg-[#040711] border border-slate-800/80 rounded-2xl md:rounded-3xl p-6 sm:p-8 text-left">
          
          {/* Inspector Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono font-bold text-slate-400">STEP {selectedNode.step}</span>
                <span className="text-slate-600">/</span>
                <h3 className="text-lg sm:text-xl font-bold text-white">{selectedNode.name}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
                {selectedNode.description}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="px-3 py-1.5 rounded-lg bg-[#060912] border border-slate-800 font-mono text-xs text-slate-300">
                <span className="text-slate-500 mr-2">PROTOCOL:</span>
                <span className="text-emerald-400 font-semibold">{selectedNode.protocol}</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-[#060912] border border-slate-800 font-mono text-xs text-slate-300">
                <span className="text-slate-500 mr-2">HOP LATENCY:</span>
                <span className="text-white font-semibold">{selectedNode.latency}</span>
              </div>
            </div>
          </div>

          {/* Failover Alert Banner (If simulated) */}
          {simulateFailover && selectedNode.id === 'routing' && (
            <Motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="my-4 p-3 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-200 text-xs font-mono flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <AlertTriangle size={15} className="text-amber-400 flex-shrink-0" />
                <span>Airtel Primary Gateway packet latency spiked to 920ms · Seamlessly auto-rerouted to Jio 5G Priority Route in 140ms</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold text-[10px]">
                ZERO DROPPED
              </span>
            </Motion.div>
          )}

          {/* Live Payload Inspector (JSON Terminal View) */}
          <div className="mt-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Terminal size={13} className="text-sky-400" />
                <span>Internal Protocol Payload & Telemetry</span>
              </span>
              <span className="text-[11px] font-mono text-emerald-400">
                Cryptographically Verified ✓
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#03060c] border border-slate-900 font-mono text-xs text-slate-300 overflow-x-auto">
              <pre>
                <code>{JSON.stringify(selectedNode.sampleData, null, 2)}</code>
              </pre>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};

export default InteractiveArchitecture;