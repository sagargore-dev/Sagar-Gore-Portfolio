import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { personalInfo } from '../../data/portfolioData';
import { useActiveSection } from '../../hooks/useActiveSection';
import { MagneticButton } from '../common/MagneticButton';

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
] as const;

const sectionIds = navItems.map((n) => n.id);

interface NavbarProps {
  onDownloadResume: () => void;
  resumeLoading: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onDownloadResume, resumeLoading }) => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const activeSection = useActiveSection(sectionIds, isHome);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2.5 sm:py-3' : 'py-3.5 sm:py-5'
      }`}
    >
      {/* Mobile Backdrop Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 -z-10 bg-black/45 backdrop-blur-[2px] lg:hidden"
          />
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'glass-panel-strong shadow-[0_14px_40px_-15px_rgba(0,0,0,0.5)]'
              : 'glass-panel'
          }`}
        >
          {/* Brand Logo */}
          <a
            href={isHome ? '#home' : '/#home'}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="group flex shrink-0 items-center gap-2.5 focus-visible:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 font-display text-xs font-bold text-white shadow-glow transition-transform duration-300 group-hover:scale-105">
              SG
            </span>
            <span className="font-display text-xs font-bold tracking-[0.12em] text-slate-900 dark:text-white sm:text-sm xl:text-base">
              {personalInfo.brandLogo}
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-0.5 lg:flex xl:gap-1">
            {navItems.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={isHome ? `#${item.id}` : `/#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-xl px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3.5 xl:text-sm ${
                    isActive
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-blue-500/25 bg-blue-500/10 dark:border-cyan-400/20 dark:bg-white/[0.08]"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/70 bg-white/70 text-slate-700 transition hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <div className="hidden sm:block">
              <MagneticButton
                onClick={onDownloadResume}
                disabled={resumeLoading}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-3.5 py-2 text-xs font-semibold text-white shadow-glow transition hover:brightness-110 disabled:opacity-60 xl:px-4"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{resumeLoading ? 'Checking...' : 'Resume'}</span>
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/70 bg-white/70 text-slate-700 transition hover:border-blue-500/40 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel-strong mt-2 rounded-2xl p-4 shadow-2xl lg:hidden"
            >
              <div className="grid grid-cols-2 gap-2">
                {navItems.map((item) => {
                  const isActive = isHome && activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={isHome ? `#${item.id}` : `/#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className={`flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'border border-blue-500/30 bg-blue-500/15 text-blue-600 dark:text-cyan-300'
                          : 'border border-transparent bg-slate-100/80 text-slate-700 hover:bg-slate-200/70 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08]'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onDownloadResume();
                }}
                disabled={resumeLoading}
                className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-glow"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
