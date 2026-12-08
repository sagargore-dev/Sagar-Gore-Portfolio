import React from 'react';
import { ArrowUp, Github, Instagram, Linkedin, Mail, MapPin, Youtube } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { portfolioConfig } from '../../config/portfolioConfig';
import { personalInfo } from '../../data/portfolioData';
import { navItems } from './Navbar';

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const handleLinkClick = (id: string) => {
    if (!isHome) {
      navigate(`/#${id}`);
      return;
    }
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const socialLinks = [
    { label: 'GitHub', href: personalInfo.socials.github, Icon: Github },
    { label: 'LinkedIn', href: personalInfo.socials.linkedin, Icon: Linkedin },
    { label: 'Instagram', href: personalInfo.socials.instagram, Icon: Instagram },
    { label: 'YouTube', href: personalInfo.socials.youtube, Icon: Youtube },
  ];

  return (
    <footer className="relative border-t border-slate-200/80 bg-[#EEF2F9]/75 py-14 dark:border-white/10 dark:bg-[#10131B]">
      <div aria-hidden="true" className="section-divider absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 font-display text-xs font-bold text-white shadow-glow">
                SG
              </span>
              <span className="font-display text-base font-bold tracking-[0.12em] text-slate-900 dark:text-white">
                {personalInfo.brandLogo}
              </span>
            </div>

            <p className="mt-3.5 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {personalInfo.title}
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Open to Software &amp; Full Stack Opportunities</span>
            </div>

            <div className="mt-4 space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                <span>{personalInfo.education.location}</span>
              </p>
              {portfolioConfig.contactEmail && (
                <p className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                  <a
                    href={`mailto:${portfolioConfig.contactEmail}`}
                    className="transition hover:text-blue-600 dark:hover:text-cyan-300"
                  >
                    {portfolioConfig.contactEmail}
                  </a>
                </p>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <p className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Portfolio Sections
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={isHome ? `#${item.id}` : `/#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className="transition hover:text-blue-600 dark:hover:text-cyan-300"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={isHome ? '#certifications' : '/#certifications'}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('certifications');
                }}
                className="transition hover:text-blue-600 dark:hover:text-cyan-300"
              >
                Certifications
              </a>
            </div>
          </div>

          {/* Social & Quick Return */}
          <div className="flex flex-col justify-between md:col-span-3 md:items-end">
            <div className="md:text-right">
              <p className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Connect
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5 md:justify-end">
                {socialLinks.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/85 text-slate-600 transition hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:bg-[#141925] dark:text-slate-300 dark:hover:text-cyan-300"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  aria-label="Scroll back to top"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-600 transition hover:-translate-y-0.5 hover:bg-blue-500/20 dark:text-cyan-300"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="mt-6 text-xs text-slate-500 dark:text-slate-500 md:text-right">
              {personalInfo.education.degree} • {personalInfo.education.university}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-slate-200/80 pt-6 text-xs text-slate-500 dark:border-white/10 dark:text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {personalInfo.name}. Crafted with React, TypeScript &amp; Motion.</p>
          <p>Engineered for clarity, accessibility &amp; high performance.</p>
        </div>
      </div>
    </footer>
  );
};
