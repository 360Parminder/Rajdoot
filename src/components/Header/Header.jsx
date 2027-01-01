import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import RajdootLogo from '../Common/RajdootLogo';
import { ArrowRight01Icon as ArrowRight, DashboardSquare01Icon as LayoutDashboard } from 'hugeicons-react';

const Header = () => {
  const location = useLocation();
  const { user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const menuItems = [
    { name: 'Features', path: '/features' },
    { name: 'Docs', path: '/docs' },
    { name: 'Pricing', path: '/plans' },
    { name: 'Contact', path: '/contact' },
  ];

  const isLandingTop = location.pathname === '/' && !isScrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-200 ${
          isLandingTop
            ? 'py-4 bg-transparent text-white'
            : isScrolled
            ? 'py-3 bg-white/95 dark:bg-[#06122B]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-blue-900/50 shadow-xs'
            : 'py-3.5 bg-[#0E36A8] dark:bg-[#061542] text-white border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Left: Brand Logo */}
          <Link to="/" className="outline-none">
            <RajdootLogo
              size="md"
              showBadge={false}
              className={isLandingTop || !isScrolled ? '!text-white' : '!text-slate-900'}
            />
          </Link>

          {/* Center: Minimal Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-xs font-medium transition-colors ${
                    isLandingTop || !isScrolled
                      ? isActive
                        ? 'text-white font-semibold'
                        : 'text-white/80 hover:text-white'
                      : isActive
                      ? 'text-[#0E36A8] dark:text-sky-400 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Right: Rectangular CTA with Arrow Box + Status Dot */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-white text-slate-950 hover:bg-sky-50 text-xs font-semibold shadow-xs transition-colors"
              >
                <LayoutDashboard size={13} />
                <span>Dashboard</span>
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className={`text-xs font-medium px-2.5 py-1.5 rounded-md transition-colors ${
                    isLandingTop || !isScrolled
                      ? 'text-white/85 hover:text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className={`inline-flex items-center gap-2 pl-3 pr-1.5 py-1.5 rounded-md text-xs font-semibold shadow-xs transition-colors ${
                    isLandingTop || !isScrolled
                      ? 'bg-white text-slate-950 hover:bg-sky-50'
                      : 'bg-[#0E36A8] text-white hover:bg-[#1442B8]'
                  }`}
                >
                  <span>Get Started</span>
                  <span
                    className={`w-5 h-5 rounded-xs flex items-center justify-center ${
                      isLandingTop || !isScrolled
                        ? 'bg-slate-950 text-white'
                        : 'bg-white text-[#0E36A8]'
                    }`}
                  >
                    <ArrowRight size={11} />
                  </span>
                </Link>
              </>
            )}
            <span
              className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]"
              title="All systems operational"
            />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center">
            <button
              className="flex flex-col justify-center items-center w-9 h-9 rounded-lg border border-white/25 bg-white/10 p-2 z-50 relative"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              <Motion.span
                className="w-5 h-0.5 bg-current mb-1 rounded-full"
                animate={isMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
              />
              <Motion.span
                className="w-5 h-0.5 bg-current mb-1 rounded-full"
                animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
              <Motion.span
                className="w-5 h-0.5 bg-current rounded-full"
                animate={isMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <Motion.div
            className="fixed inset-0 bg-[#081A52]/95 backdrop-blur-xl z-40 lg:hidden pt-24 px-6 pb-8 flex flex-col justify-between overflow-y-auto text-white"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <nav className="flex flex-col space-y-2">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center justify-between px-3 py-3 rounded-xl text-base font-medium hover:bg-white/10 transition-colors"
                >
                  <span>{item.name}</span>
                  <ArrowRight size={16} className="text-sky-300" />
                </Link>
              ))}
            </nav>

            <div className="pt-6 border-t border-white/15 flex flex-col gap-3">
              {user ? (
                <Link to="/dashboard" className="w-full">
                  <button className="w-full py-3 bg-white text-slate-950 font-semibold rounded-lg flex items-center justify-center gap-2 text-sm">
                    <LayoutDashboard size={16} />
                    <span>Dashboard</span>
                  </button>
                </Link>
              ) : (
                <>
                  <Link to="/login" className="w-full">
                    <button className="w-full py-3 border border-white/25 bg-white/10 text-white font-semibold rounded-lg text-sm">
                      Log In
                    </button>
                  </Link>
                  <Link to="/register" className="w-full">
                    <button className="w-full py-3 bg-white text-slate-950 font-semibold rounded-lg flex items-center justify-center gap-2 text-sm">
                      <span>Get Started</span>
                      <ArrowRight size={15} />
                    </button>
                  </Link>
                </>
              )}
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
