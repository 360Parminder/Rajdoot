import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight01Icon,
  Tick01Icon,
  Key01Icon,
  FlashIcon,
  Shield01Icon,
  BarChartIcon,
  Clock01Icon,
  ComputerTerminal01Icon,
  CreditCardIcon,
  CancelCircleIcon,
  RefreshIcon,
  Layers01Icon,
} from 'hugeicons-react';
import PaymentComponent from '../components/PaymentComponent';
import { useAuth } from '../hooks/useAuth';

const CALC_TIERS = {
  INDIVIDUAL: {
    id: 'explore',
    name: 'Explore',
    basePrice: 0,
    desc: 'For developers testing OTP flows and local sandbox integrations.',
    includes: ['2 API keys', '1,000 test OTPs', 'Sandbox webhooks', 'Basic logs'],
  },
  TEAM: {
    id: 'build',
    name: 'Build',
    basePrice: 29,
    desc: 'For growing apps dispatching production OTPs and alerts.',
    includes: ['10 API keys', '15 carrier routes', 'DLT auto-scrub', 'Live analytics'],
  },
  BUSINESS: {
    id: 'operate',
    name: 'Operate',
    basePrice: 99,
    desc: 'For high-volume teams needing multi-carrier failover.',
    includes: ['50 API keys', 'Priority routing', 'Signed webhooks', '24/7 support'],
  },
  ENTERPRISE: {
    id: 'orchestrate',
    name: 'Orchestrate',
    basePrice: 299,
    desc: 'Dedicated throughput, custom SLAs, and private routes.',
    includes: ['Unlimited keys', 'Dedicated SMPP', 'Custom SLA', 'Account engineer'],
  },
};

const TIER_CARDS = [
  {
    id: 'explore',
    label: 'EXPLORE',
    price: '$0',
    period: 'per month',
    desc: 'Discover how fast Rajdoot delivers OTPs in your app',
    features: [
      '2 active API keys',
      '1,000 OTPs / month',
      '3 carrier routes',
      'Basic delivery logs',
      'Community support',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    id: 'build',
    label: 'BUILD',
    price: '$29',
    period: 'per month',
    desc: 'For startups and small teams shipping production alerts',
    features: [
      '10 active API keys',
      '25,000 OTPs / month',
      '15 carrier routes',
      'DLT template scrub',
      'Live analytics',
      'Priority support',
    ],
    cta: 'Start Building',
    popular: false,
  },
  {
    id: 'operate',
    label: 'OPERATE',
    price: '$99',
    period: 'per month',
    desc: 'For teams running high-throughput messaging at scale',
    features: [
      '50 active API keys',
      '250,000 OTPs / month',
      'Multi-carrier failover',
      'Signed DLR webhooks',
      'Team permissions',
      'Audit logs',
      'Priority support',
    ],
    cta: 'Start Team Plan',
    popular: true,
  },
  {
    id: 'orchestrate',
    label: 'ORCHESTRATE',
    price: 'Custom',
    period: '',
    desc: 'For organizations with dedicated telecom volume & SLAs',
    features: [
      'Unlimited API keys',
      'Custom volume limits',
      'Dedicated SMPP bind',
      'SSO / SCIM',
      'Dedicated infrastructure',
      'Custom integrations',
      '99.99% SLA & support',
    ],
    cta: 'Talk to Sales',
    popular: false,
  },
];

const FAQS = [
  {
    q: 'Can I change plans anytime?',
    a: 'Yes. Upgrade or downgrade your workspace whenever your traffic changes. Your new plan takes effect on your billing cycle.',
  },
  {
    q: 'Can multiple engineers use one workspace?',
    a: 'Yes. Operate and Orchestrate plans include shared workspaces, role permissions, and team API key management.',
  },
  {
    q: 'What happens when I reach my OTP limit?',
    a: 'Rajdoot notifies you as you approach your limit. You can upgrade or enable pay-as-you-go overflow so messages never drop.',
  },
  {
    q: 'Is annual billing available?',
    a: 'Yes. Choose annual billing to receive a discounted rate on all paid messaging plans.',
  },
  {
    q: 'Can I start without a credit card?',
    a: 'Yes. You can test Rajdoot with the free Explore plan and sandbox keys before committing to a paid plan.',
  },
];

const Plans = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showPayment, setShowPayment] = useState(false);

  // Calculator state
  const [activeTab, setActiveTab] = useState('TEAM');
  const [apiKeys, setApiKeys] = useState(12);
  const [monthlyOtps, setMonthlyOtps] = useState(24); // in thousands (e.g. 24K)
  const [smsRuns, setSmsRuns] = useState(18); // in thousands
  const [teamMembers, setTeamMembers] = useState(6);

  const currentTier = CALC_TIERS[activeTab];
  const keysCost = apiKeys * 2;
  const otpCost = Math.round(monthlyOtps * 0.75);
  const smsCost = Math.round(smsRuns * 0.65);
  const totalCost = currentTier.basePrice + keysCost + otpCost + smsCost;

  const handlePlanSelect = (plan) => {
    if (plan.id === 'orchestrate' || plan.price === 'Custom') {
      navigate('/contact');
      return;
    }
    if (!user) {
      navigate('/login');
      return;
    }
    navigate('/payment', { state: { plan } });
    setSelectedPlan(plan);
    setShowPayment(true);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050C20] text-slate-900 dark:text-slate-100 font-sans transition-colors">
      {/* ───── 1. Royal Cobalt Blue Hero + Interactive Calculator ───── */}
      <section className="bg-[#1642B8] dark:bg-[#0A2268] text-white pt-28 pb-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block font-mono text-[11px] tracking-widest uppercase text-sky-200 mb-3">
              [ PRICING ]
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight mb-3">
              Pay for the messaging <br className="hidden sm:inline" />
              capacity you need
            </h1>
            <p className="text-xs sm:text-sm text-sky-100/85 max-w-md mx-auto leading-relaxed">
              Transparent SMS and OTP pricing. Scale your routes and volume as your application grows.
            </p>
          </div>

          {/* Blueprint Frame */}
          <div className="relative border border-white/30 p-4 sm:p-6 bg-[#1C4BC4]/40 dark:bg-[#0D2A7E]/50">
            {/* Corner Blueprint Handles */}
            <span className="absolute -top-1 -left-1 w-2 h-2 bg-white" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-white" />
            <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white" />

            {/* Tier Tabs */}
            <div className="flex flex-wrap justify-center gap-1 mb-5">
              {Object.keys(CALC_TIERS).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 text-[11px] font-mono tracking-wider uppercase border transition-colors cursor-pointer ${
                    activeTab === tab
                      ? 'bg-white/20 border-white/60 text-white font-semibold'
                      : 'bg-white/5 border-white/15 text-sky-100/75 hover:bg-white/10'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* 3-Column Calculator Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/20 bg-white/10 backdrop-blur-xs divide-y lg:divide-y-0 lg:divide-x divide-white/20">
              {/* Left: Base Plan */}
              <div className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-sky-200 mb-4">
                    YOUR BASE PLAN
                  </div>
                  <div className="w-10 h-10 border border-white/30 bg-white/10 flex items-center justify-center mb-4">
                    <Layers01Icon size={18} className="text-white" />
                  </div>
                  <div className="flex items-baseline gap-1.5 mb-2">
                    <span className="text-3xl font-bold">${currentTier.basePrice}</span>
                    <span className="text-[11px] text-sky-200">per month</span>
                  </div>
                  <p className="text-xs text-sky-100/85 leading-relaxed mb-5">
                    {currentTier.desc}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-[11px] text-sky-200 font-medium">What&apos;s included:</div>
                  <ul className="space-y-1.5 text-xs text-white/90">
                    {currentTier.includes.map((inc) => (
                      <li key={inc} className="flex items-center gap-2">
                        <Tick01Icon size={13} className="text-sky-200 shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Center: Configure Sliders */}
              <div className="lg:col-span-4 p-5 sm:p-6 space-y-5">
                <div className="text-[10px] font-mono uppercase tracking-widest text-sky-200">
                  CONFIGURE YOUR VOLUME
                </div>

                {[
                  { label: 'ACTIVE API KEYS', value: apiKeys, display: `${apiKeys}`, min: 1, max: 50, onChange: setApiKeys },
                  { label: 'MONTHLY OTPS', value: monthlyOtps, display: `${monthlyOtps}K`, min: 1, max: 100, onChange: setMonthlyOtps },
                  { label: 'SMS TRAFFIC', value: smsRuns, display: `${smsRuns}K`, min: 1, max: 100, onChange: setSmsRuns },
                  { label: 'TEAM MEMBERS', value: teamMembers, display: `${teamMembers}`, min: 1, max: 30, onChange: setTeamMembers },
                ].map((slider) => {
                  const pct = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
                  return (
                    <div key={slider.label} className="space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono tracking-wider">
                        <span className="text-sky-100">{slider.label}</span>
                        <span className="px-1.5 py-0.5 bg-white/15 border border-white/25 text-white">
                          {slider.display}
                        </span>
                      </div>
                      <div className="relative h-4 bg-white/15 border border-white/25">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full bg-white/90 transition-all"
                        />
                        <input
                          type="range"
                          min={slider.min}
                          max={slider.max}
                          value={slider.value}
                          onChange={(e) => slider.onChange(Number(e.target.value))}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right: Estimated Cost */}
              <div className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-sky-200 mb-4">
                    ESTIMATED COST
                  </div>

                  <div className="space-y-1.5 text-xs pb-4 border-b border-white/15 mb-4">
                    <div className="flex justify-between">
                      <span className="font-mono font-semibold">{apiKeys}</span>
                      <span className="text-sky-100">API keys</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-mono font-semibold">{monthlyOtps},000</span>
                      <span className="text-sky-100">monthly OTPs</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-mono font-semibold">{smsRuns},000</span>
                      <span className="text-sky-100">SMS messages</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-sky-100 mb-5">
                    <div className="flex justify-between">
                      <span>Base plan</span>
                      <span className="font-mono text-white">${currentTier.basePrice}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>API keys</span>
                      <span className="font-mono text-white">${keysCost}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>OTP usage</span>
                      <span className="font-mono text-white">${otpCost}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>SMS usage</span>
                      <span className="font-mono text-white">${smsCost}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between pt-3 border-t border-white/15 mb-4">
                    <span className="text-xs text-sky-100">Estimated total</span>
                    <span className="text-2xl font-bold">${totalCost}/mo</span>
                  </div>

                  <button
                    onClick={() => handlePlanSelect({ id: currentTier.id, name: currentTier.name, price: `$${totalCost}` })}
                    className="w-full py-2.5 px-4 bg-white hover:bg-sky-50 text-slate-950 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <ArrowRight01Icon size={14} />
                    <span>Start Building</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Guarantees Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 text-[11px] text-sky-100/90 max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-1.5">
              <CreditCardIcon size={14} />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <RefreshIcon size={14} />
              <span>Change anytime</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <FlashIcon size={14} />
              <span>Pay only for what you use</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <CancelCircleIcon size={14} />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stepped Blue Band */}
      <div className="h-2 bg-[#4A72D6]" />
      <div className="h-2 bg-[#9CB6EC]" />

      {/* ───── 2. Growth Curve Split ("Your cost should scale with your work") ───── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5">
            <span className="inline-block font-mono text-[11px] tracking-widest uppercase text-slate-500 dark:text-sky-400 border border-slate-300 dark:border-blue-800 px-2 py-0.5 mb-4">
              [ BUILT FOR GROWTH ]
            </span>
            <h2 className="text-3xl font-bold text-slate-950 dark:text-white tracking-tight leading-tight mb-3">
              Your cost should scale with your work
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              Start with sandbox testing and expand as your message volume grows. Rajdoot keeps pricing transparent as you add routes and team members.
            </p>
            <button
              onClick={() => navigate('/docs')}
              className="inline-flex items-center gap-2 px-4 py-2 border border-slate-300 dark:border-blue-800 text-xs font-semibold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-[#0B1736] transition-colors cursor-pointer"
            >
              <ArrowRight01Icon size={13} />
              <span>How pricing works</span>
            </button>
          </div>

          <div className="md:col-span-7">
            <div className="border border-slate-200 dark:border-blue-900/50 bg-[#F8FAFC] dark:bg-[#081330] p-6 relative">
              <svg viewBox="0 0 420 200" className="w-full h-48">
                {/* Subtle Grid */}
                <defs>
                  <pattern id="dotGrid" width="16" height="16" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="#CBD5E1" opacity="0.5" />
                  </pattern>
                </defs>
                <rect width="420" height="200" fill="url(#dotGrid)" />

                {/* Diagonal Growth Line */}
                <line x1="40" y1="165" x2="390" y2="25" stroke="#1642B8" strokeWidth="2" />

                {/* 4 Milestone Points */}
                {[
                  { x: 55, y: 158, label: 'EXPLORE', sub: 'Start with sandbox' },
                  { x: 145, y: 123, label: 'BUILD', sub: 'Production OTPs' },
                  { x: 240, y: 85, label: 'OPERATE', sub: 'Scale across teams' },
                  { x: 335, y: 47, label: 'SCALE', sub: 'Dedicated routes' },
                ].map((pt) => (
                  <g key={pt.label}>
                    <circle cx={pt.x} cy={pt.y} r="4" fill="#1642B8" />
                    <text x={pt.x + 8} y={pt.y + 12} fontSize="8" fontWeight="700" fill="#1642B8" fontFamily="monospace">
                      {pt.label}
                    </text>
                    <text x={pt.x + 8} y={pt.y + 22} fontSize="7" fill="#64748B">
                      {pt.sub}
                    </text>
                  </g>
                ))}
              </svg>
              <div className="flex justify-between text-[10px] font-mono text-slate-400 uppercase mt-2">
                <span>Workload</span>
                <span>Usage →</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── 3. 4-Column Tier Cards ("A plan for every stage") ───── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="inline-block font-mono text-[11px] tracking-widest uppercase text-slate-500 dark:text-sky-400 mb-3">
            [ PLANS ]
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white tracking-tight mb-2">
            A plan for every stage <br className="hidden sm:inline" />
            of your messaging journey
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Start where you are. Upgrade when your traffic demands it.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {TIER_CARDS.map((card) => (
            <div
              key={card.id}
              className={`relative border p-5 flex flex-col justify-between transition-colors ${
                card.popular
                  ? 'bg-[#1642B8] text-white border-[#1642B8] shadow-lg shadow-blue-900/15'
                  : 'bg-white dark:bg-[#081330] text-slate-900 dark:text-white border-slate-200 dark:border-blue-900/50'
              }`}
            >
              {card.popular && (
                <span className="absolute -top-5 right-0 bg-[#D7E3FC] text-[#1642B8] text-[9px] font-mono font-bold px-2 py-0.5 uppercase tracking-wider">
                  • MOST POPULAR
                </span>
              )}

              <div>
                <div
                  className={`w-7 h-7 flex items-center justify-center mb-4 ${
                    card.popular ? 'bg-[#EAE68A] text-slate-950' : 'bg-[#1642B8] text-white'
                  }`}
                >
                  <Key01Icon size={14} />
                </div>

                <div className={`text-[10px] font-mono uppercase tracking-wider mb-1 ${card.popular ? 'text-sky-200' : 'text-slate-500 dark:text-slate-400'}`}>
                  {card.label}
                </div>

                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl font-bold">{card.price}</span>
                  {card.period && (
                    <span className={`text-[11px] ${card.popular ? 'text-sky-200' : 'text-slate-500 dark:text-slate-400'}`}>
                      {card.period}
                    </span>
                  )}
                </div>

                <p className={`text-[11px] leading-relaxed mb-5 pb-4 border-b ${
                  card.popular ? 'text-sky-100 border-white/15' : 'text-slate-500 dark:text-slate-400 border-slate-100 dark:border-blue-900/40'
                }`}>
                  {card.desc}
                </p>

                <div className={`text-[10px] font-medium mb-2.5 ${card.popular ? 'text-sky-200' : 'text-slate-500 dark:text-slate-400'}`}>
                  What&apos;s included:
                </div>

                <ul className="space-y-2 mb-6">
                  {card.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-[11px]">
                      <Tick01Icon
                        size={13}
                        className={`shrink-0 mt-0.5 ${card.popular ? 'text-sky-200' : 'text-[#1642B8] dark:text-sky-400'}`}
                      />
                      <span className={card.popular ? 'text-white/95' : 'text-slate-700 dark:text-slate-300'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handlePlanSelect({ id: card.id, name: card.label, price: card.price })}
                className={`w-full py-2 px-3 text-xs font-semibold flex items-center justify-center gap-1.5 border transition-colors cursor-pointer ${
                  card.popular
                    ? 'bg-white text-slate-950 border-white hover:bg-sky-50'
                    : 'bg-white dark:bg-transparent text-slate-900 dark:text-white border-slate-300 dark:border-blue-800 hover:bg-slate-50 dark:hover:bg-blue-950/40'
                }`}
              >
                <ArrowRight01Icon size={12} />
                <span>{card.cta}</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ───── 4. Usage Transparency Bento ("Know what you're paying for") ───── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="inline-block font-mono text-[11px] tracking-widest uppercase text-slate-500 dark:text-sky-400 mb-3">
            [ TRANSPARENCY ]
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white tracking-tight mb-2">
            Know what you&apos;re paying for
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Every OTP, SMS, and webhook delivery is tracked in real time so you always know your usage and spend.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch mb-12">
          {/* Left Column */}
          <div className="flex flex-col gap-4">
            <div className="flex-1 border border-slate-200 dark:border-blue-900/50 bg-white dark:bg-[#081330] p-5 flex flex-col justify-between">
              <BarChartIcon size={18} className="text-slate-500 dark:text-sky-400 mb-6" />
              <div>
                <h3 className="text-sm font-semibold text-[#1642B8] dark:text-sky-400 mb-1">OTP execution</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Verification codes generated and routed across carriers.
                </p>
              </div>
            </div>
            <div className="flex-1 border border-slate-200 dark:border-blue-900/50 bg-white dark:bg-[#081330] p-5 flex flex-col justify-between">
              <Shield01Icon size={18} className="text-slate-500 dark:text-sky-400 mb-6" />
              <div>
                <h3 className="text-sm font-semibold text-[#1642B8] dark:text-sky-400 mb-1">DLT &amp; sender headers</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Pre-validated templates and entity IDs included free.
                </p>
              </div>
            </div>
          </div>

          {/* Center Cobalt Blue Card */}
          <div className="bg-[#1642B8] text-white p-6 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-sky-200 mb-5">
                USAGE THIS MONTH
              </div>

              <div className="space-y-4">
                {[
                  { label: 'OTP REQUESTS', val: '38,920', pct: '68%' },
                  { label: 'SMS TRAFFIC', val: '68%', pct: '54%' },
                  { label: 'WEBHOOK DELIVERY', val: '99.9%', pct: '92%' },
                  { label: 'PROJECTED USAGE', val: '74%', pct: '74%' },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-[10px] font-mono mb-1.5">
                      <span className="text-sky-100">{bar.label}</span>
                      <span>{bar.val}</span>
                    </div>
                    <div className="h-2 bg-white/15 overflow-hidden">
                      <div style={{ width: bar.pct }} className="h-full bg-[#EAE68A]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => navigate(user ? '/dashboard' : '/register')}
              className="mt-6 w-full py-2 px-3 bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowRight01Icon size={13} />
              <span>View detailed breakdown</span>
            </button>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-4">
            <div className="flex-1 border border-slate-200 dark:border-blue-900/50 bg-white dark:bg-[#081330] p-5 flex flex-col justify-between">
              <Clock01Icon size={18} className="text-slate-500 dark:text-sky-400 mb-6" />
              <div>
                <h3 className="text-sm font-semibold text-[#1642B8] dark:text-sky-400 mb-1">Webhook runs</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Real-time delivery receipts pushed to your endpoints.
                </p>
              </div>
            </div>
            <div className="flex-1 border border-slate-200 dark:border-blue-900/50 bg-white dark:bg-[#081330] p-5 flex flex-col justify-between">
              <ComputerTerminal01Icon size={18} className="text-slate-500 dark:text-sky-400 mb-6" />
              <div>
                <h3 className="text-sm font-semibold text-[#1642B8] dark:text-sky-400 mb-1">Connected SDKs</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Node.js, Python, Go, and REST integrations without surcharges.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Runtime Logo Strip */}
        <div className="text-center pt-4">
          <div className="text-[11px] text-slate-400 mb-4">Works across your stack</div>
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm font-semibold text-slate-500 dark:text-slate-400">
            <span>Node.js</span>
            <span>Python</span>
            <span>Go</span>
            <span>cURL</span>
            <span>Next.js</span>
            <span>SMPP</span>
          </div>
        </div>
      </section>

      {/* ───── 5. 2-Column FAQ Grid ("Pricing questions, answered") ───── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-24">
        <div className="text-center mb-12">
          <span className="inline-block font-mono text-[11px] tracking-widest uppercase text-slate-500 dark:text-sky-400 mb-3">
            [ FAQS ]
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white tracking-tight">
            Pricing questions, answered
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQS.map((faq) => (
            <div
              key={faq.q}
              className="border border-slate-200 dark:border-blue-900/50 bg-white dark:bg-[#081330] p-6"
            >
              <h3 className="text-sm font-semibold text-[#1642B8] dark:text-sky-400 mb-2">
                {faq.q}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}

          {/* Dotted Accent Cell matching reference */}
          <div className="hidden md:flex border border-slate-200 dark:border-blue-900/50 bg-[#F8FAFC] dark:bg-[#081330] p-6 items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                Need custom volume pricing?
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Talk to our team for enterprise SLAs.
              </p>
            </div>
            <button
              onClick={() => navigate('/contact')}
              className="px-4 py-2 bg-[#1642B8] text-white text-xs font-semibold hover:bg-[#14399E] transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Payment Modal */}
      {showPayment && selectedPlan && (
        <PaymentComponent
          plan={selectedPlan}
          onClose={() => setShowPayment(false)}
        />
      )}
    </div>
  );
};

export default Plans;
