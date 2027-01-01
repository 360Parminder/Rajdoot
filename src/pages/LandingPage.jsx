import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion } from 'motion/react';
import { useAuth } from '../hooks/useAuth';
import RajdootLogo from '../components/Common/RajdootLogo';
import heroBlueImg from '../assets/image/landing/hero-blue.jpg';
import bentoSceneImg from '../assets/image/landing/bento-scene.jpg';
import auraGlowImg from '../assets/image/landing/aura-glow.jpg';
import navyBokehImg from '../assets/image/landing/navy-bokeh.jpg';
import {
  ArrowRight01Icon as ArrowRight,
  Tick01Icon as Check,
  Copy01Icon as Copy,
  StarIcon as Star,
  SentIcon as Send,
} from 'hugeicons-react';

const LandingPage = () => {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);

  const sampleCurl = `POST https://api.rajdoot.com/v1/messages/send-otp`;

  const handleCopy = () => {
    navigator.clipboard.writeText(sampleCurl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] dark:bg-[#050C20] text-slate-900 dark:text-slate-100 transition-colors">
      {/* ───── 1. Full-Bleed Cobalt Blue Hero with Integrated Portrait ───── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0C36A8] via-[#2F68DF] to-[#EAEEF6] text-white pt-28 pb-20 sm:pb-24">
        <img
          src={heroBlueImg}
          alt="Rajdoot hero"
          className="absolute inset-0 w-full h-full object-cover object-top opacity-85 mix-blend-normal pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C36A8]/55 via-[#1E54C8]/25 to-[#EAEEF6]/90 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#EAEEF6] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Row: Stepped Floating Nodes Left + Value Prop & CTA Right */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-20 sm:mb-28">
            <div className="md:col-span-5 space-y-10 pt-4 text-xs font-medium text-white/95 drop-shadow-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_#fff]" />
                <span>Sub-500ms OTP</span>
              </div>
              <div className="flex items-center gap-2.5 pl-6">
                <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_#fff]" />
                <span>DLT Compliant</span>
              </div>
              <div className="flex items-center gap-2.5 pl-12">
                <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_#fff]" />
                <span>Multi-Carrier Routing</span>
              </div>
            </div>

            <div className="md:col-span-7 md:pl-16 pt-2">
              <p className="text-xl sm:text-2xl font-medium leading-snug text-white max-w-sm mb-5 drop-shadow-xs">
                Deliver Critical OTPs Through One Reliable API
              </p>
              <Link
                to={user ? '/dashboard' : '/register'}
                className="inline-flex items-center gap-2.5 pl-3.5 pr-1.5 py-1.5 rounded-md bg-white text-slate-950 hover:bg-sky-50 text-xs font-semibold shadow-md transition-colors"
              >
                <span>{user ? 'Open Dashboard' : 'Get API Key'}</span>
                <span className="w-5 h-5 rounded-xs bg-slate-950 text-white flex items-center justify-center">
                  <ArrowRight size={11} />
                </span>
              </Link>
            </div>
          </div>

          {/* Giant Display Headline with Inline Image Pill */}
          <Motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-10"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-[78px] font-medium tracking-tight uppercase leading-[1.02] text-white drop-shadow-sm">
              <span className="flex flex-wrap items-center gap-3 sm:gap-5">
                <span>SEND FASTER</span>
                <span className="inline-flex items-center gap-1.5 p-1 rounded-md bg-white/25 backdrop-blur-md border border-white/35 shadow-lg">
                  <img
                    src={bentoSceneImg}
                    alt="Workspace"
                    className="w-16 sm:w-24 h-8 sm:h-11 object-cover rounded-xs"
                  />
                  <span className="px-2 text-[10px] sm:text-xs font-mono font-semibold tracking-normal normal-case text-white">
                    api.rajdoot.com
                  </span>
                </span>
                <span>HERE</span>
              </span>
              <span className="block text-right text-white/95 mt-1 sm:mt-2">
                POWERED BY RAJDOOT
              </span>
            </h1>
          </Motion.div>

          {/* Bottom-left caption & metric */}
          <div className="max-w-xs space-y-3 text-xs text-white/95">
            <p className="leading-relaxed">
              Send OTPs and transactional SMS with reliable multi-carrier routing and instant delivery receipts.
            </p>
            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-1.5">
                <img src={heroBlueImg} alt="User" className="w-5 h-5 rounded-full object-cover border border-white" />
                <img src={bentoSceneImg} alt="User" className="w-5 h-5 rounded-full object-cover border border-white" />
                <span className="w-5 h-5 rounded-full bg-emerald-400 border border-white text-[9px] font-bold text-slate-900 flex items-center justify-center">✓</span>
              </div>
              <span className="font-mono text-[11px]">99.99% Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* ───── 2. Stack Strip + Split Highlight (Smoothly fades into #F5F7FB) ───── */}
      <section className="bg-gradient-to-b from-[#EAEEF6] via-[#EEF1F8] to-[#F5F7FB] pt-6 pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 5 Horizontal Tech Stack Logos (svgl-style crisp SVGs) */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 mb-16">
            {[
              {
                name: 'Node.js',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                    <path d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2z" fill="#5FA04E" />
                    <path d="M12 7.2l4.5 2.6v5.2L12 17.6l-4.5-2.6V9.8L12 7.2z" fill="#FFFFFF" fillOpacity="0.25" />
                  </svg>
                ),
              },
              {
                name: 'Python',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                    <path d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S3 5.9 3 10.1s3.1 4 3.1 4h1.8v-2s-.1-3 3-3h4.9s2.8 0 2.8-2.7V4.7S19 2 11.9 2zm-2.1 1.6a.7.7 0 110 1.4.7.7 0 010-1.4z" fill="#3776AB" />
                    <path d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5s3.5.4 3.5-3.8-3.1-4-3.1-4h-1.8v2s.1 3-3 3H8.2s-2.8 0-2.8 2.7v1.7S5 22 12.1 22zm2.1-1.6a.7.7 0 110-1.4.7.7 0 010 1.4z" fill="#FFD43B" />
                  </svg>
                ),
              },
              {
                name: 'Go',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-6 h-5" fill="none">
                    <rect x="2" y="6" width="20" height="12" rx="6" fill="#00ADD8" />
                    <text x="12" y="14.5" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif">GO</text>
                  </svg>
                ),
              },
              {
                name: 'TypeScript',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                    <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
                    <text x="12.5" y="17.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF" fontFamily="sans-serif">TS</text>
                  </svg>
                ),
              },
              {
                name: 'Next.js',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                    <circle cx="12" cy="12" r="10" fill="#0F172A" />
                    <path d="M8.5 16V8l7.8 10.1" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M15.5 8v4.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                ),
              },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-center gap-2.5 py-2 text-sm font-semibold text-slate-700"
              >
                {item.icon}
                <span>{item.name}</span>
              </div>
            ))}
          </div>

          {/* 2-Column Split */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center max-w-5xl mx-auto">
            {/* Left: Square Visual Card with Floating Glass Metric Pills */}
            <div className="md:col-span-5">
              <div className="relative aspect-square max-w-[320px] mx-auto rounded-xl overflow-hidden shadow-lg">
                <img
                  src={bentoSceneImg}
                  alt="Rajdoot platform"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081533]/65 via-transparent to-[#081533]/20" />

                {/* Floating Pill 1 */}
                <div className="absolute top-6 left-4 bg-slate-900/75 backdrop-blur-md border border-white/20 rounded-lg px-3 py-2 text-white shadow-md">
                  <div className="text-[10px] text-sky-200">Delivery Rate</div>
                  <div className="text-sm font-bold">99.98%</div>
                </div>

                {/* Floating Pill 2 */}
                <div className="absolute top-12 right-4 bg-slate-900/75 backdrop-blur-md border border-white/20 rounded-lg px-3 py-2 text-white shadow-md">
                  <div className="text-[10px] text-sky-200">Avg Latency</div>
                  <div className="text-sm font-bold">342ms</div>
                </div>

                {/* Floating Pill 3 */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-slate-900/80 backdrop-blur-md border border-white/20 rounded-lg px-3.5 py-2 text-white shadow-md whitespace-nowrap">
                  <div className="text-[10px] text-sky-200">Active Gateways</div>
                  <div className="text-sm font-bold">14 Routes</div>
                </div>
              </div>
            </div>

            {/* Right: 2 Mini Thumbnail Cards + Heading with Inline Button */}
            <div className="md:col-span-7 space-y-5">
              <div className="grid grid-cols-2 gap-3 max-w-xs">
                <img
                  src={heroBlueImg}
                  alt="Developer workflow"
                  className="h-14 w-full object-cover rounded-lg border border-slate-200 dark:border-blue-800/60"
                />
                <img
                  src={bentoSceneImg}
                  alt="Cloud routing"
                  className="h-14 w-full object-cover rounded-lg border border-slate-200 dark:border-blue-800/60"
                />
              </div>

              <div className="flex flex-wrap items-end gap-4">
                <h2 className="text-2xl sm:text-3xl font-medium text-slate-900 dark:text-white tracking-tight leading-tight max-w-md">
                  Empowering Teams To Ship At Leading Organizations
                </h2>
                <Link
                  to={user ? '/dashboard' : '/register'}
                  className="inline-flex items-center gap-2 pl-3 pr-1.5 py-1.5 rounded-md bg-slate-950 dark:bg-white text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 transition-opacity mb-1"
                >
                  <span>Start Free</span>
                  <span className="w-4 h-4 rounded-xs bg-white dark:bg-slate-950 text-slate-950 dark:text-white flex items-center justify-center">
                    <ArrowRight size={10} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── 3. 3x2 Asymmetric Bento Grid ("Developer Tools For Reliable Delivery") ───── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-md mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-medium text-slate-950 dark:text-white tracking-tight leading-tight mb-3">
            Developer Tools <br /> For Reliable Delivery
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Built for clean API integration, automated carrier failover, and real-time observability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Royal Blue (Top-right arrow, centered photo frame, text bottom) */}
          <Link
            to="/api-reference"
            className="group relative rounded-lg bg-[#0E38AC] text-white p-6 flex flex-col justify-between min-h-[360px] transition-transform hover:-translate-y-0.5"
          >
            <div className="flex justify-end">
              <span className="w-6 h-6 rounded-xs bg-slate-950 text-white flex items-center justify-center">
                <ArrowRight size={11} />
              </span>
            </div>

            <div className="mx-auto w-44 h-44 rounded-lg overflow-hidden border border-white/20 shadow-md">
              <img src={heroBlueImg} alt="OTP Verification" className="w-full h-full object-cover" />
            </div>

            <div>
              <h3 className="text-base font-semibold mb-1">OTP Verification</h3>
              <p className="text-xs text-sky-100/85 leading-relaxed">
                Generate and verify 6-digit codes with sub-second delivery.
              </p>
            </div>
          </Link>

          {/* Card 2: Dark Full-Bleed Image Card (Centered text over image) */}
          <Link
            to="/features"
            className="group relative rounded-lg overflow-hidden text-white p-6 flex flex-col justify-end min-h-[360px] transition-transform hover:-translate-y-0.5"
          >
            <img src={bentoSceneImg} alt="Carrier Failover" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050C20]/90 via-[#050C20]/35 to-transparent" />

            <div className="relative z-10 text-center px-2 mb-3">
              <h3 className="text-base font-semibold mb-1">Carrier Failover</h3>
              <p className="text-xs text-sky-100/85 leading-relaxed">
                Multi-route switching keeps delivery rates above 99.9%.
              </p>
            </div>

            <div className="relative z-10 flex justify-end">
              <span className="w-6 h-6 rounded-xs bg-slate-950 text-white flex items-center justify-center">
                <ArrowRight size={11} />
              </span>
            </div>
          </Link>

          {/* Card 3: Royal Blue (Framed image top-right, text bottom-left) */}
          <Link
            to="/features"
            className="group relative rounded-lg bg-[#0E38AC] text-white p-6 flex flex-col justify-between min-h-[360px] transition-transform hover:-translate-y-0.5"
          >
            <div className="flex justify-end">
              <div className="w-40 h-44 rounded-lg overflow-hidden border border-white/20 shadow-md">
                <img src={navyBokehImg} alt="DLT Auto-Scrub" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="flex items-end justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold mb-1">DLT Auto-Scrub</h3>
                <p className="text-xs text-sky-100/85 leading-relaxed">
                  Pre-validated templates and sender headers.
                </p>
              </div>
              <span className="w-6 h-6 rounded-xs bg-slate-950 text-white flex items-center justify-center shrink-0">
                <ArrowRight size={11} />
              </span>
            </div>
          </Link>

          {/* Card 4: Light Gray (2 side-by-side images top, text bottom) */}
          <Link
            to="/docs"
            className="group relative rounded-lg bg-[#E6E9F0] dark:bg-[#0B1736] text-slate-900 dark:text-white p-6 flex flex-col justify-between min-h-[360px] transition-transform hover:-translate-y-0.5"
          >
            <div className="grid grid-cols-2 gap-2.5">
              <img src={heroBlueImg} alt="Webhooks" className="h-36 w-full object-cover rounded-lg" />
              <img src={bentoSceneImg} alt="DLR Logs" className="h-36 w-full object-cover rounded-lg" />
            </div>

            <div className="flex items-end justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold mb-1">Signed Webhooks</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Instant delivery receipts pushed to your server.
                </p>
              </div>
              <span className="w-6 h-6 rounded-xs bg-slate-950 text-white flex items-center justify-center shrink-0">
                <ArrowRight size={11} />
              </span>
            </div>
          </Link>

          {/* Card 5: Royal Blue (Image top, text middle-left, arrow bottom-right) */}
          <Link
            to="/docs"
            className="group relative rounded-lg bg-[#0E38AC] text-white p-6 flex flex-col justify-between min-h-[360px] transition-transform hover:-translate-y-0.5"
          >
            <div className="h-36 rounded-lg overflow-hidden border border-white/20">
              <img src={auraGlowImg} alt="Developer Sandbox" className="w-full h-full object-cover" />
            </div>

            <div>
              <h3 className="text-base font-semibold mb-1">Developer Sandbox</h3>
              <p className="text-xs text-sky-100/85 leading-relaxed">
                Test flows locally without consuming live credits.
              </p>
            </div>

            <div className="flex justify-end">
              <span className="w-6 h-6 rounded-xs bg-slate-950 text-white flex items-center justify-center">
                <ArrowRight size={11} />
              </span>
            </div>
          </Link>

          {/* Card 6: Light Gray (Text top-left, image bottom, arrow bottom-right) */}
          <Link
            to="/features"
            className="group relative rounded-lg bg-[#E6E9F0] dark:bg-[#0B1736] text-slate-900 dark:text-white p-6 flex flex-col justify-between min-h-[360px] transition-transform hover:-translate-y-0.5"
          >
            <div>
              <h3 className="text-base font-semibold mb-1">Live Telemetry</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Track latency, route health, and delivery logs in one view.
              </p>
            </div>

            <div className="relative h-40 rounded-lg overflow-hidden">
              <img src={bentoSceneImg} alt="Live Telemetry" className="w-full h-full object-cover" />
              <span className="absolute bottom-2.5 right-2.5 w-6 h-6 rounded-xs bg-slate-950 text-white flex items-center justify-center">
                <ArrowRight size={11} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* ───── 4. Full-Width Royal Blue Split Feature (Smooth Fade-In & Fade-Out) ───── */}
      <section className="relative bg-gradient-to-b from-[#F5F7FB] via-[#0C38AC] to-[#F5F7FB] text-white py-28 sm:py-32">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#F5F7FB] via-[#7A9AE2]/50 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 top-24 bottom-24 bg-[#0C38AC] pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F5F7FB] via-[#7A9AE2]/50 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 text-center lg:text-left flex flex-col items-center lg:items-start">
            <div className="mb-4">
              <RajdootLogo size="lg" showText={false} showBadge={false} className="!text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight leading-tight mb-4">
              API Gateway <br /> Always Online
            </h2>
            <p className="text-xs sm:text-sm text-sky-100/85 max-w-xs leading-relaxed mb-6">
              Dispatch OTPs and alerts across 14 carrier routes with automatic failover.
            </p>
            <Link
              to={user ? '/dashboard' : '/register'}
              className="inline-flex items-center gap-2 pl-3.5 pr-1.5 py-1.5 rounded-md bg-white text-slate-950 hover:bg-sky-50 text-xs font-semibold transition-colors"
            >
              <span>Start Free</span>
              <span className="w-5 h-5 rounded-xs bg-slate-950 text-white flex items-center justify-center">
                <ArrowRight size={11} />
              </span>
            </Link>
          </div>

          <div className="lg:col-span-7">
            {/* Aura Image Backdrop behind Frosted Console Window */}
            <div className="relative rounded-2xl overflow-hidden p-4 sm:p-6 shadow-2xl">
              <img
                src={auraGlowImg}
                alt="API aura"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="relative z-10 rounded-xl bg-[#071129]/85 backdrop-blur-xl border border-white/15 p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="font-semibold">Rajdoot Dispatch</span>
                  </div>
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 text-[11px] text-sky-300 hover:text-white cursor-pointer"
                  >
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copied ? 'Copied' : 'Copy Endpoint'}</span>
                  </button>
                </div>

                {/* Simulated Request / Response Stream */}
                <div className="space-y-3 text-xs">
                  <div className="max-w-sm rounded-lg bg-white/10 p-3 text-sky-100">
                    POST /v1/messages/send-otp → <span className="font-mono text-white">+919876543210</span>
                  </div>
                  <div className="ml-auto max-w-xs rounded-lg bg-sky-500/25 border border-sky-400/30 p-3 text-white">
                    Routing via primary carrier gateway...
                  </div>
                  <div className="max-w-sm rounded-lg bg-white/10 p-3 text-emerald-300 font-mono">
                    200 OK · Delivered in 342ms (ID: msg_94a2c)
                  </div>
                </div>

                {/* Bottom Input Bar */}
                <div className="pt-2 flex items-center justify-between rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-xs text-slate-400">
                  <span className="font-mono truncate">{sampleCurl}</span>
                  <span className="w-6 h-6 rounded bg-sky-500 text-white flex items-center justify-center shrink-0">
                    <Send size={11} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── 5. Analytics Dashboard Preview ("Understand Traffic With Live Data") ───── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        <div className="relative rounded-2xl overflow-hidden p-6 sm:p-10 text-white shadow-xl">
          <img
            src={navyBokehImg}
            alt="Analytics backdrop"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#08194A]/55" />

          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <h2 className="text-2xl sm:text-3xl font-medium tracking-tight leading-tight">
                Understand Traffic <br /> With Live Data
              </h2>
              <p className="text-xs text-sky-100/85 max-w-xs leading-relaxed">
                Track delivery rates, latency trends, and carrier routes over time.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-4">
              {/* Wide Line Chart Card */}
              <div className="lg:col-span-8 rounded-xl bg-white dark:bg-[#081433] text-slate-900 dark:text-white p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold">Weekly Delivery Volume</span>
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">+12% this week</span>
                </div>
                <svg viewBox="0 0 400 100" className="w-full h-28">
                  <defs>
                    <linearGradient id="rajdootChart" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1442B8" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#1442B8" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,70 C60,60 110,75 160,48 C210,24 260,38 315,28 C355,20 380,22 400,15 L400,100 L0,100 Z"
                    fill="url(#rajdootChart)"
                  />
                  <path
                    d="M0,70 C60,60 110,75 160,48 C210,24 260,38 315,28 C355,20 380,22 400,15"
                    fill="none"
                    stroke="#1442B8"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>

              {/* Right Card: Score + Activity Bars */}
              <div className="lg:col-span-4 space-y-4">
                <div className="rounded-xl bg-white dark:bg-[#081433] text-slate-900 dark:text-white p-4">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mb-1">Delivery Score</div>
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="text-2xl font-bold">99.9%</span>
                    <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">Optimal</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div className="h-full w-[96%] bg-[#1442B8] rounded-full" />
                  </div>
                </div>

                <div className="rounded-xl bg-white dark:bg-[#081433] text-slate-900 dark:text-white p-4">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mb-2">Gateway Activity</div>
                  <div className="flex items-end gap-1.5 h-12">
                    {[45, 70, 55, 85, 65, 95, 88].map((h, i) => (
                      <div
                        key={i}
                        style={{ height: `${h}%` }}
                        className="flex-1 rounded-t bg-[#1442B8] dark:bg-sky-400"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Bottom Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Avg Latency', value: '342ms' },
                { label: 'Active Gateways', value: '14' },
                { label: 'DLT Match', value: '100%' },
                { label: 'Uptime', value: '99.99%' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-white dark:bg-[#081433] text-slate-900 dark:text-white p-4"
                >
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mb-1">{stat.label}</div>
                  <div className="text-lg font-bold">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───── 6. Testimonials ("Trusted By Teams") ───── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-lg mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-medium text-slate-950 dark:text-white tracking-tight mb-3">
            Trusted By Teams <br /> Shipping Every Day
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Built for product teams that rely on fast, predictable OTP and SMS delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Dark Blue Visual Testimonial */}
          <div className="relative rounded-lg overflow-hidden text-white p-6 flex flex-col justify-between min-h-[220px]">
            <img src={navyBokehImg} alt="Testimonial" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#081433]/55" />

            <div className="relative z-10 flex items-center justify-between text-xs">
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-current" />
                ))}
              </div>
              <span className="font-mono text-sky-200">4.9/5</span>
            </div>

            <div className="relative z-10">
              <div className="text-sm font-semibold">Parminder Singh</div>
              <div className="text-[11px] text-sky-200/80">Founder, Webmint</div>
            </div>
          </div>

          {/* Card 2: White Card */}
          <div className="rounded-lg bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-blue-900/50 p-6 flex flex-col justify-between min-h-[220px]">
            <div className="flex items-center justify-between text-xs mb-4">
              <div className="flex items-center gap-0.5 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-current" />
                ))}
              </div>
              <span className="font-mono text-slate-500">5/5</span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              “Rajdoot cut our OTP delivery latency in half. Integration took less than ten minutes.”
            </p>

            <div className="flex items-center gap-2.5">
              <img src={heroBlueImg} alt="Aarav Mehta" className="w-7 h-7 rounded object-cover" />
              <div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">Aarav Mehta</div>
                <div className="text-[10px] text-slate-500">Engineering Lead</div>
              </div>
            </div>
          </div>

          {/* Card 3: White Card */}
          <div className="rounded-lg bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-blue-900/50 p-6 flex flex-col justify-between min-h-[220px]">
            <div className="flex items-center justify-between text-xs mb-4">
              <div className="flex items-center gap-0.5 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-current" />
                ))}
              </div>
              <span className="font-mono text-slate-500">5/5</span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              “Carrier failover and signed webhooks work reliably out of the box without extra setup.”
            </p>

            <div className="flex items-center gap-2.5">
              <img src={bentoSceneImg} alt="Rohan Kapoor" className="w-7 h-7 rounded object-cover" />
              <div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">Rohan Kapoor</div>
                <div className="text-[10px] text-slate-500">Backend Architect</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── 7. Dark Blue Final CTA Banner ───── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="relative rounded-xl overflow-hidden px-6 py-16 text-center text-white shadow-xl">
          <img
            src={navyBokehImg}
            alt="CTA background"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#061338]/55" />

          <div className="relative z-10">
            <h2 className="text-2xl sm:text-4xl font-medium tracking-tight mb-3">
              Your messaging deserves <br className="hidden sm:inline" />
              reliable delivery
            </h2>
            <p className="text-xs text-sky-100/85 max-w-sm mx-auto mb-7">
              Start with sandbox API keys in seconds. No credit card required.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to={user ? '/dashboard' : '/register'}
                className="inline-flex items-center gap-2 pl-3.5 pr-1.5 py-1.5 rounded-md bg-white text-slate-950 hover:bg-sky-50 text-xs font-semibold transition-colors"
              >
                <span>{user ? 'Dashboard' : 'Start Free'}</span>
                <span className="w-5 h-5 rounded-xs bg-slate-950 text-white flex items-center justify-center">
                  <ArrowRight size={11} />
                </span>
              </Link>
              <Link
                to="/docs"
                className="inline-flex items-center gap-2 pl-3.5 pr-1.5 py-1.5 rounded-md border border-white/25 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors"
              >
                <span>Read Docs</span>
                <span className="w-5 h-5 rounded-xs bg-white text-slate-950 flex items-center justify-center">
                  <ArrowRight size={11} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
