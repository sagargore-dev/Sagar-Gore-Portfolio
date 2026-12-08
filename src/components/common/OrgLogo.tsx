import React from 'react';

interface OrgLogoProps {
  id: string;
  shortMark?: string;
  className?: string;
}

export const OrgLogo: React.FC<OrgLogoProps> = ({ id, shortMark = 'SG', className = 'h-11 w-11' }) => {
  if (id.includes('microsoft')) {
    return (
      <div
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-center rounded-2xl border border-slate-200/80 bg-white/80 p-2.5 shadow-sm dark:border-white/10 dark:bg-[#141925] ${className}`}
      >
        <svg viewBox="0 0 24 24" className="h-full w-full">
          <rect x="2" y="2" width="9" height="9" rx="1.5" fill="#F25022" />
          <rect x="13" y="2" width="9" height="9" rx="1.5" fill="#7FBA00" />
          <rect x="2" y="13" width="9" height="9" rx="1.5" fill="#00A4EF" />
          <rect x="13" y="13" width="9" height="9" rx="1.5" fill="#FFB900" />
        </svg>
      </div>
    );
  }

  if (id.includes('tekloomy')) {
    return (
      <div
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-center rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-600/20 via-indigo-600/20 to-cyan-500/20 font-display text-sm font-bold text-blue-600 dark:text-cyan-300 ${className}`}
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M4 7h16M12 7v11M7.5 13.5l4.5 4.5 4.5-4.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (id.includes('softjs3')) {
    return (
      <div
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-center rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 font-mono text-xs font-bold text-cyan-700 dark:text-cyan-300 ${className}`}
      >
        JS3
      </div>
    );
  }

  if (id.includes('edunet')) {
    return (
      <div
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-center rounded-2xl border border-violet-500/30 bg-gradient-to-br from-violet-500/20 to-blue-500/20 font-display text-xs font-bold text-violet-700 dark:text-violet-300 ${className}`}
      >
        ED
      </div>
    );
  }

  if (id.includes('codemore')) {
    return (
      <div
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-center rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-blue-500/15 to-cyan-500/20 font-mono text-xs font-bold text-blue-700 dark:text-cyan-300 ${className}`}
      >
        &lt;/&gt;
      </div>
    );
  }

  if (id.includes('infosys')) {
    return (
      <div
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-center rounded-2xl border border-amber-500/35 bg-amber-500/15 font-display text-xs font-bold text-amber-700 dark:text-amber-300 ${className}`}
      >
        IS
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/15 font-mono text-xs font-bold text-blue-600 dark:text-cyan-300 ${className}`}
    >
      {shortMark}
    </div>
  );
};
