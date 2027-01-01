import React, { useState } from 'react';
import { motion as Motion } from 'motion/react';
import { 
  Network, 
  ShieldCheck, 
  Zap, 
  Webhook, 
  Server, 
  TestTube2, 
  ChevronRight,
  Layers
} from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: <Network className="w-5 h-5 text-sky-500" />,
    badge: "SMART ROUTING",
    title: "Dynamic Telecom Carrier Mesh",
    description: "Automatic traffic balancing across direct Tier-1 carrier binds (Airtel, Jio, Vi). If a carrier exhibits congestion or latency >800ms, messages fail over instantaneously in under 300ms.",
    stat: "<300ms failover",
    statLabel: "Carrier Reroute",
    codeTag: "SMPP 3.4 Bind"
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-sky-500" />,
    badge: "DLT COMPLIANCE",
    title: "Automated TRAI DLT Engine",
    description: "Never lose a critical OTP to telecommunication compliance rejections. Rajdoot automatically matches templates, maps Entity IDs (PE-ID), and scrubs variable parameters.",
    stat: "0.00%",
    statLabel: "Rejection Rate",
    codeTag: "TRAI Compliant"
  },
  {
    icon: <Zap className="w-5 h-5 text-sky-500" />,
    badge: "SUB-SECOND OTP",
    title: "Zero-Wait Verification Engine",
    description: "Engineered specifically for signup conversion. Deterministic 6-digit token generation, crypto-safe hashing, and automated expiration with handset delivery receipts in under 500ms.",
    stat: "420ms",
    statLabel: "Median Delivery",
    codeTag: "Fast-Track Pipeline"
  },
  {
    icon: <Webhook className="w-5 h-5 text-sky-500" />,
    badge: "REAL-TIME TELEMETRY",
    title: "Cryptographically Signed Webhooks",
    description: "Stream handset delivery receipts (DLR) to your servers in real-time. Verified with HMAC-SHA256 signatures, exponential backoff retries, and comprehensive delivery audit logs.",
    stat: "100%",
    statLabel: "Audit Trail",
    codeTag: "HMAC-SHA256"
  },
  {
    icon: <Server className="w-5 h-5 text-sky-500" />,
    badge: "HIGH THROUGHPUT",
    title: "Enterprise Dual-Stack Protocols",
    description: "Connect via lightweight JSON REST APIs for web/mobile apps, or bind directly via persistent TCP SMPP 3.4 sessions for banking-grade 10,000+ messages per second bursts.",
    stat: "10k+ msg/s",
    statLabel: "Burst Capacity",
    codeTag: "REST & SMPP"
  },
  {
    icon: <TestTube2 className="w-5 h-5 text-sky-500" />,
    badge: "DEVELOPER EXPERIENCE",
    title: "Deterministic Sandbox Simulator",
    description: "Test error handling, telecom timeout edge cases, and webhook ingestion in local dev or CI/CD pipelines without sending real SMS or spending credits.",
    stat: "Free",
    statLabel: "Unlimited Testing",
    codeTag: "Deterministic Mock"
  },
];

const FeatureOverview = () => {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 z-10" id="features">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/80 text-sky-700 dark:text-sky-300 text-xs font-mono font-semibold uppercase tracking-wider mb-4">
          <Layers size={13} className="text-sky-500" />
          <span>Core Telecommunication Platform</span>
        </div>
        
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-tight mb-4">
          Built for engineers who care about <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-sky-500 to-blue-500 dark:from-sky-300 dark:to-sky-400 bg-clip-text text-transparent">
            every single dropped message.
          </span>
        </h2>
        
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Generic SMS aggregators treat delivery as a best-effort afterthought. Rajdoot gives you carrier-grade transparency, programmatic failover, and sub-500ms speed.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <Motion.div
            key={index}
            onMouseEnter={() => setActiveCard(index)}
            onMouseLeave={() => setActiveCard(null)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className={`group relative rounded-2xl p-7 transition-all duration-200 flex flex-col justify-between border ${
              activeCard === index
                ? 'bg-gradient-to-b from-sky-50/50 to-white dark:from-[#0d1629] dark:to-[#040711] border-sky-500/80 dark:border-sky-400 shadow-[0_0_25px_rgba(14,165,233,0.15)] -translate-y-1'
                : 'bg-white dark:bg-[#070c17] border-slate-200 dark:border-slate-800/80 hover:border-slate-400 dark:hover:border-slate-700 shadow-xs'
            }`}
          >
            <div>
              {/* Header with Icon & Tech Badge */}
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/50 flex items-center justify-center">
                  {feature.icon}
                </div>
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-sky-50/50 dark:bg-slate-800 text-sky-800 dark:text-sky-300 border border-sky-100 dark:border-slate-700">
                  {feature.codeTag}
                </span>
              </div>

              {/* Title & Badge */}
              <div className="mb-2">
                <span className="text-[11px] font-mono font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                  {feature.badge}
                </span>
                <h3 className="text-xl font-bold text-slate-950 dark:text-white mt-1">
                  {feature.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {feature.description}
              </p>
            </div>

            {/* Stat Footer with Micro-metric */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-lg font-bold font-mono text-slate-950 dark:text-white">
                  {feature.stat}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">
                  {feature.statLabel}
                </span>
              </div>

              <Link 
                to="/features"
                className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
              >
                <span>Learn more</span>
                <ChevronRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

          </Motion.div>
        ))}
      </div>

    </section>
  );
};

export default FeatureOverview;
