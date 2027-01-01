import React, { useState } from 'react';
import { motion as Motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Check, 
  ArrowRight, 
  Zap, 
  Calculator,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const PricingSection = () => {
  const { user } = useAuth();
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [messageVolume, setMessageVolume] = useState(25000);

  const isAnnual = billingCycle === 'annual';

  const plans = [
    {
      name: 'Sandbox & Free',
      monthlyPrice: 0,
      period: 'forever',
      description: 'Ideal for prototyping, local integration testing, and CI/CD pipelines.',
      badge: 'Zero Commitment',
      features: [
        '100 messages / day free',
        'Full REST API & SDK access',
        'Deterministic test phone numbers',
        'Real-time webhook simulator',
        'Community Discord support',
        '1 API Key'
      ],
      recommended: false,
      ctaText: 'Start Free'
    },
    {
      name: 'Developer / Starter',
      monthlyPrice: isAnnual ? 11 : 14,
      period: isAnnual ? '/mo (billed annually)' : '/mo',
      description: 'For growing apps and small teams requiring fast-track production delivery.',
      badge: 'Fast-Track',
      features: [
        '5,000 messages / day',
        'Automated TRAI DLT scrubbing',
        'Sub-500ms OTP delivery pipeline',
        'Signed HMAC-SHA256 webhooks',
        '5 API Keys with scoped permissions',
        'Priority email support (<4h SLA)'
      ],
      recommended: false,
      ctaText: 'Start Free Trial'
    },
    {
      name: 'Pro Production',
      monthlyPrice: isAnnual ? 39 : 49,
      period: isAnnual ? '/mo (billed annually)' : '/mo',
      description: 'Engineered for production scale with carrier failover and 99.99% delivery SLA.',
      badge: 'Most Popular',
      features: [
        '50,000 messages / day',
        'Multi-carrier dynamic failover (Airtel/Jio/Vi)',
        'Zero-wait OTP verification engine',
        'Dedicated high-throughput queue',
        'Custom Sender IDs (Headers)',
        '99.99% uptime delivery guarantee',
        'Unlimited API Keys & team roles'
      ],
      recommended: true,
      ctaText: 'Launch Pro'
    },
    {
      name: 'Enterprise Scale',
      monthlyPrice: isAnnual ? 79 : 99,
      period: isAnnual ? '/mo (billed annually)' : '/mo',
      description: 'Custom carrier infrastructure, high-burst throughput, and compliance consulting.',
      badge: 'Dedicated Binds',
      features: [
        'Custom volume (1M+ messages/mo)',
        'Persistent TCP SMPP 3.4 Binds',
        '10,000+ msg/sec burst throughput',
        'Dedicated Principal Entity (PE-ID) onboarding',
        'Custom DLR webhook retry policies',
        '24/7 dedicated Slack war-room & phone support',
        'Tailored legal SLA & BAA'
      ],
      recommended: false,
      ctaText: 'Contact Telecom Sales'
    }
  ];

  const estimatedCost = (messageVolume * 0.0028).toFixed(2);
  const estimatedSavings = (messageVolume * 0.0042).toFixed(2);

  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 z-10" id="pricing">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/80 text-sky-700 dark:text-sky-300 text-xs font-mono font-semibold uppercase tracking-wider mb-4">
          <Zap size={13} className="text-sky-500" />
          <span>Transparent Pricing</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-4">
          Predictable pricing that <span className="bg-gradient-to-r from-sky-500 to-blue-500 dark:from-sky-300 dark:to-sky-400 bg-clip-text text-transparent">scales with your traffic.</span>
        </h2>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
          Start in our free sandbox. Upgrade to dedicated carrier binds when you are ready to scale. No hidden telecom markup, no surprises.
        </p>

        {/* Monthly vs Annual Toggle */}
        <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              billingCycle === 'monthly'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Monthly Billing
          </button>
          <button
            onClick={() => setBillingCycle('annual')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              billingCycle === 'annual'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <span>Annual Billing</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      {/* Dynamic Volume Estimator Slider */}
      <div className="max-w-3xl mx-auto mb-16 p-6 rounded-2xl bg-white dark:bg-[#080d18] border border-slate-200 dark:border-slate-800 shadow-sm text-left">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Calculator size={18} className="text-slate-600 dark:text-slate-300" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Volume Cost Calculator
            </h4>
          </div>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Direct Routing Unit Rate: <strong className="text-slate-900 dark:text-white">$0.0028 / SMS</strong>
          </span>
        </div>

        <div className="mb-4">
          <div className="flex justify-between items-center text-xs font-mono mb-2">
            <span className="text-slate-500 dark:text-slate-400">Monthly Volume</span>
            <span className="text-base font-bold text-slate-900 dark:text-white">
              {messageVolume.toLocaleString()} messages / month
            </span>
          </div>
          <input
            type="range"
            min="5000"
            max="250000"
            step="5000"
            value={messageVolume}
            onChange={(e) => setMessageVolume(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
            <span>5k</span>
            <span>50k</span>
            <span>100k</span>
            <span>175k</span>
            <span>250k+</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-mono">
          <div>
            <span className="text-[10px] text-slate-400 block">ESTIMATED COST</span>
            <span className="text-lg font-bold text-slate-900 dark:text-white">${estimatedCost}</span>
            <span className="text-[10px] text-slate-400">/mo</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">SAVINGS VS AGGREGATORS</span>
            <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">+${estimatedSavings}</span>
            <span className="text-[10px] text-emerald-600/80 dark:text-emerald-400/80 block">saved per month</span>
          </div>
          <div className="col-span-2 sm:col-span-1 flex flex-col justify-center">
            <span className="text-[10px] text-slate-400 block">RECOMMENDED PLAN</span>
            <span className="font-bold text-slate-900 dark:text-white">
              {messageVolume <= 100 ? 'Free' : messageVolume <= 25000 ? 'Developer / Starter' : messageVolume <= 150000 ? 'Pro Production' : 'Enterprise'}
            </span>
          </div>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {plans.map((plan, index) => {
          return (
            <Motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -3 }}
              className={`relative rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 text-left ${
                plan.recommended
                  ? 'bg-gradient-to-b from-sky-50 to-white dark:from-[#0d1629] dark:to-[#040711] border-2 border-sky-500 shadow-[0_0_35px_rgba(14,165,233,0.18)] lg:-translate-y-2'
                  : 'bg-white dark:bg-[#070c17] border border-slate-200 dark:border-slate-800/80 hover:border-slate-400 dark:hover:border-slate-700 shadow-xs'
              }`}
            >
              {/* Recommended Top Badge */}
              {plan.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-sky-500 to-sky-600 text-white font-mono text-[10px] font-bold tracking-wider uppercase shadow-md shadow-sky-500/30 flex items-center gap-1">
                  <Sparkles size={10} />
                  <span>RECOMMENDED</span>
                </div>
              )}

              <div>
                {/* Plan Header */}
                <div className="mb-4">
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 inline-block mb-2">
                    {plan.badge}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 min-h-[32px] leading-relaxed">
                    {plan.description}
                  </p>
                </div>

                {/* Price Display */}
                <div className="mb-6 pb-5 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold font-mono text-slate-900 dark:text-white">
                      ${plan.monthlyPrice}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                      {plan.period}
                    </span>
                  </div>
                </div>

                {/* Feature List */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 leading-snug">
                      <div className="w-4 h-4 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={10} className="text-slate-900 dark:text-emerald-400 stroke-[3]" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <Link to={user ? '/plans' : '/register'} className="w-full mt-auto">
                <Motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 rounded-xl font-semibold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    plan.recommended
                      ? 'bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white shadow-md shadow-sky-500/25'
                      : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight size={13} />
                </Motion.button>
              </Link>

            </Motion.div>
          );
        })}
      </div>

    </section>
  );
};

export default PricingSection;
