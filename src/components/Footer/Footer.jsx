import React from 'react';
import { Link } from 'react-router-dom';
import RajdootLogo from '../Common/RajdootLogo';
import { GithubIcon as Github, NewTwitterIcon as Twitter, Linkedin01Icon as Linkedin } from 'hugeicons-react';

const Footer = () => {
  return (
    <footer className="w-full bg-white dark:bg-[#050C20] text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-blue-900/50 pt-14 pb-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200 dark:border-blue-900/40">
          {/* Left: Bold Editorial Brand Wordmark */}
          <div className="md:col-span-6 flex items-start">
            <Link to="/" className="w-fit">
              <RajdootLogo
                size="lg"
                showBadge={false}
                className="[&_span]:text-3xl sm:[&_span]:text-4xl [&_span]:tracking-tight"
              />
            </Link>
          </div>

          {/* Right: 3 Compact Columns */}
          <div className="md:col-span-2 space-y-2.5 text-xs">
            <h4 className="font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Product
            </h4>
            <ul className="space-y-2">
              <li><Link to="/features" className="hover:text-[#0E36A8] dark:hover:text-sky-400 transition-colors">Features</Link></li>
              <li><Link to="/docs" className="hover:text-[#0E36A8] dark:hover:text-sky-400 transition-colors">Documentation</Link></li>
              <li><Link to="/api-reference" className="hover:text-[#0E36A8] dark:hover:text-sky-400 transition-colors">API Reference</Link></li>
              <li><Link to="/plans" className="hover:text-[#0E36A8] dark:hover:text-sky-400 transition-colors">Pricing</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-xs">
            <h4 className="font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Company
            </h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-[#0E36A8] dark:hover:text-sky-400 transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-[#0E36A8] dark:hover:text-sky-400 transition-colors">Contact</Link></li>
              <li><a href="https://github.com/360Parminder/Rajdoot" target="_blank" rel="noopener noreferrer" className="hover:text-[#0E36A8] dark:hover:text-sky-400 transition-colors">GitHub</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-xs">
            <h4 className="font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Support
            </h4>
            <ul className="space-y-2">
              <li><Link to="/terms-of-service" className="hover:text-[#0E36A8] dark:hover:text-sky-400 transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-[#0E36A8] dark:hover:text-sky-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/cookie-policy" className="hover:text-[#0E36A8] dark:hover:text-sky-400 transition-colors">Cookie Policy</Link></li>
              <li><a href="mailto:support@rajdoot.pro" className="hover:text-[#0E36A8] dark:hover:text-sky-400 transition-colors">support@rajdoot.pro</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <span>© {new Date().getFullYear()} Webmint. All rights reserved.</span>

          <div className="flex items-center gap-5">
            <div className="inline-flex items-center gap-1.5 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>All systems operational</span>
            </div>

            <div className="flex items-center gap-3.5">
              <a
                href="https://x.com/360parminder"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="hover:text-[#0E36A8] dark:hover:text-sky-400 transition-colors"
              >
                <Twitter size={14} />
              </a>
              <a
                href="https://github.com/360Parminder/Rajdoot"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Github size={14} />
              </a>
              <a
                href="https://www.linkedin.com/in/360parminder/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-[#0E36A8] dark:hover:text-sky-400 transition-colors"
              >
                <Linkedin size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
