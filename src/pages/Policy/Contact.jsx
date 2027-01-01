import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github } from 'lucide-react';
import {
  Mail01Icon,
  Location01Icon,
  TwitterIcon,
  Linkedin01Icon,
  ArrowRight01Icon,
  LinkSquare01Icon,
  CreditCardIcon,
  Clock01Icon,
  Copy01Icon,
  Tick01Icon,
  BookOpen01Icon,
  CloudServerIcon,
  Shield01Icon,
  CheckmarkCircle02Icon
} from 'hugeicons-react';
import useMessageCard from '../../hooks/useMessageCard';
import MessageCard from '../../components/Card/MessageCard';

const Contact = () => {
  const { message: messageCard, showMessage, setMessage: setMessageState } = useMessageCard();
  const [copiedItem, setCopiedItem] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    topic: 'Enterprise Volume & SLAs',
    message: ''
  });

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(id);
    showMessage("Copied!", `${text} copied to clipboard`, "success");
    setTimeout(() => setCopiedItem(''), 2000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showMessage("Missing Fields", "Please complete all required fields.", "warning");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      showMessage("Message Sent", "Thank you for reaching out! Our team will respond shortly.", "success");
    }, 800);
  };

  const socialLinks = [
    {
      name: 'Twitter / X',
      icon: <TwitterIcon size={18} />,
      url: 'https://x.com/360parminder',
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin01Icon size={18} />,
      url: 'https://www.linkedin.com/in/360parminder/',
    },
    {
      name: 'GitHub',
      icon: <Github size={18} />,
      url: 'https://github.com/360Parminder/Rajdoot',
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FB] dark:bg-[#050C20] text-slate-900 dark:text-slate-100 pt-28 pb-24 px-4 sm:px-6 lg:px-8 font-sans transition-colors duration-300">
      {messageCard && (
        <MessageCard
          title={messageCard.title}
          message={messageCard.message}
          type={messageCard.type}
          onClose={() => setMessageState(null)}
        />
      )}

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white tracking-tight mb-3">
            Contact
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Questions about integration, volume pricing, or support? Send us a message.
          </p>
        </div>

        {/* 2-Column Content: Form on Left, Contact Details on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          {/* Left Column: Form */}
          <div className="lg:col-span-7">
            <div className="border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#070c18] shadow-xs">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                Send us a message
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6">
                Fill out the form below and our team will get back to you within 2 business hours.
              </p>

              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckmarkCircle02Icon size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Inquiry Received
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                    Thanks for reaching out, {formData.name}! We've logged your request and an engineer will reply to {formData.email} shortly.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', company: '', topic: 'Enterprise Volume & SLAs', message: '' });
                    }}
                    className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline pt-2"
                  >
                    Send another inquiry →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Parminder Singh"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-[#0a1122] border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Work Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-[#0a1122] border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Webmint"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-[#0a1122] border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Inquiry Topic
                      </label>
                      <select
                        name="topic"
                        value={formData.topic}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-[#0a1122] border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 transition-all"
                      >
                        <option value="Enterprise Volume & SLAs">Enterprise Volume & SLAs</option>
                        <option value="API Integration & SDKs">API Integration & SDKs</option>
                        <option value="Billing & Invoicing">Billing & Invoicing</option>
                        <option value="Carrier Routing & Deliverability">Carrier Routing & Deliverability</option>
                        <option value="General Question">General Question</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your message volume, carrier delivery requirements, or technical questions..."
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-[#0a1122] border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-7 py-3 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white text-xs font-semibold rounded-xl transition-all shadow-xs flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Sending inquiry...</span>
                    ) : (
                      <>
                        <span>Submit inquiry</span>
                        <ArrowRight01Icon size={14} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Email Support Card */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-3xl p-6 bg-white dark:bg-[#070c18] shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                  <Mail01Icon size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Direct Email Support
                  </h3>
                  <p className="text-xs text-slate-500">Reach our engineering team</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-[#0a1122] border border-slate-200 dark:border-slate-800">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                      Official Contact
                    </span>
                    <a
                      href="mailto:support@rajdoot.pro"
                      className="text-xs sm:text-sm font-mono font-medium text-slate-900 dark:text-white hover:text-sky-500 transition-colors"
                    >
                      support@rajdoot.pro
                    </a>
                  </div>
                  <button
                    onClick={() => copyToClipboard('support@rajdoot.pro', 'email')}
                    className="p-2 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                    title="Copy email"
                  >
                    {copiedItem === 'email' ? (
                      <Tick01Icon size={15} className="text-emerald-500" />
                    ) : (
                      <Copy01Icon size={15} />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
                  <Clock01Icon size={14} className="text-slate-400" />
                  <span>Average response time: &lt; 2 hours on business days</span>
                </div>
              </div>
            </div>

            {/* Payment & Merchant Grievance Card */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-3xl p-6 bg-white dark:bg-[#070c18] shadow-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                  <CreditCardIcon size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Payment Gateway Support
                  </h3>
                  <p className="text-xs text-slate-500">Billing & refund policy inquiries</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                For transactions processed through our payment gateway, you can access the verified Merchant Grievance desk:
              </p>
              <a
                href="https://merchant.razorpay.com/policy/Pb5NdiUQ3s3IUU/contact_us"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
              >
                <span>Razorpay Merchant Support Desk</span>
                <LinkSquare01Icon size={13} />
              </a>
            </div>

            {/* Office Location & Social Links */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-3xl p-6 bg-white dark:bg-[#070c18] shadow-xs">
              <div className="flex items-start gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center flex-shrink-0">
                  <Location01Icon size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-0.5">
                    Operating Office
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Alwar, Rajasthan, India
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Social Channels
                </span>
                <div className="flex items-center gap-2">
                  {socialLinks.map((item) => (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-[#0a1122] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                      title={item.name}
                    >
                      {item.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;