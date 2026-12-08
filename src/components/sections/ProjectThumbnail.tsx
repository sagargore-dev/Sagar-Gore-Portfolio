import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  GitBranch,
  GraduationCap,
  Pill,
  ShieldAlert,
  ShoppingBasket,
  Sprout,
} from 'lucide-react';
import { ProjectItem } from '../../data/portfolioData';

interface ProjectThumbnailProps {
  project: ProjectItem;
  compact?: boolean;
}

export const ProjectThumbnail: React.FC<ProjectThumbnailProps> = ({
  project,
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);

  if (project.thumbnailImage && !imgError) {
    return (
      <img
        src={project.thumbnailImage}
        alt={`${project.title} preview`}
        loading="lazy"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  const renderArtwork = () => {
    switch (project.slug) {
      case 'medistore-mern':
        return (
          <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0B162D] via-[#0F172A] to-[#08121E] p-5 text-white">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/20 px-2.5 py-0.5 font-mono text-[10px] text-blue-200">
                <Pill className="h-3 w-3" />
                MERN Pharmacy API
              </span>
              <div className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="h-2 w-2 rounded-full bg-blue-400/60" />
              </div>
            </div>

            <div className="my-auto grid grid-cols-3 gap-2.5 pt-3 transition-transform duration-500 group-hover:-translate-y-1">
              <div className="col-span-2 rounded-xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-md">
                <div className="flex items-center justify-between text-[10px] text-slate-300">
                  <span>Catalog &amp; Cart</span>
                  <span className="text-cyan-300">REST / Auth</span>
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="h-2 w-4/5 rounded bg-blue-400/40" />
                  <div className="h-2 w-3/5 rounded bg-white/15" />
                </div>
                <div className="mt-3 flex gap-1.5">
                  <span className="rounded bg-emerald-500/25 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300">
                    Checkout
                  </span>
                  <span className="rounded bg-violet-500/25 px-1.5 py-0.5 font-mono text-[9px] text-violet-200">
                    Admin Panel
                  </span>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl border border-cyan-400/25 bg-cyan-500/10 p-2.5">
                <Activity className="h-4 w-4 text-cyan-300" />
                <div>
                  <div className="h-1.5 w-full rounded bg-cyan-300/40" />
                  <div className="mt-1 h-1.5 w-2/3 rounded bg-white/20" />
                </div>
              </div>
            </div>
          </div>
        );

      case 'ai-crime-analytics':
        return (
          <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#160E2E] via-[#111428] to-[#090C18] p-5 text-white">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/20 px-2.5 py-0.5 font-mono text-[10px] text-violet-200">
                <ShieldAlert className="h-3 w-3" />
                Random Forest Classifier
              </span>
              <span className="font-mono text-[10px] text-violet-300">ML Pipeline</span>
            </div>

            <div className="my-auto flex items-end justify-between gap-2 pt-3 transition-transform duration-500 group-hover:scale-[1.03]">
              <div className="flex h-24 w-full items-end gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                {[38, 64, 52, 85, 70, 92, 58].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-gradient-to-t from-violet-600/70 to-cyan-400/80 transition-all duration-500 group-hover:brightness-125"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 p-2 text-center">
                <GitBranch className="h-5 w-5 text-violet-300" />
                <span className="mt-1.5 font-mono text-[9px] text-slate-200">Ensemble Trees</span>
              </div>
            </div>
          </div>
        );

      case 'online-bookshop':
        return (
          <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0A1E29] via-[#0F172A] to-[#09121B] p-5 text-white">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/20 px-2.5 py-0.5 font-mono text-[10px] text-cyan-200">
                <BookOpen className="h-3 w-3" />
                Django MVT + MySQL
              </span>
              <span className="font-mono text-[10px] text-cyan-300">ORM Storefront</span>
            </div>

            <div className="my-auto grid grid-cols-3 gap-2.5 pt-3 transition-transform duration-500 group-hover:-translate-y-1">
              {[0, 1, 2].map((book) => (
                <div
                  key={book}
                  className="flex h-24 flex-col justify-between rounded-xl border border-white/10 bg-white/[0.06] p-2.5"
                >
                  <div className="h-8 w-full rounded-lg bg-gradient-to-br from-cyan-400/30 to-blue-500/30" />
                  <div className="space-y-1">
                    <div className="h-1.5 w-full rounded bg-white/30" />
                    <div className="h-1.5 w-2/3 rounded bg-cyan-300/40" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'student-performance-prediction':
        return (
          <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0C1932] via-[#111827] to-[#090D16] p-5 text-white">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/20 px-2.5 py-0.5 font-mono text-[10px] text-blue-200">
                <GraduationCap className="h-3 w-3" />
                Academic ML Predictor
              </span>
              <span className="font-mono text-[10px] text-blue-300">Scikit-learn</span>
            </div>

            <div className="my-auto rounded-xl border border-white/10 bg-white/[0.05] p-3.5 transition-transform duration-500 group-hover:scale-[1.02]">
              <svg viewBox="0 0 220 68" className="h-16 w-full overflow-visible">
                <defs>
                  <linearGradient id="studentCurve" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                </defs>
                <path
                  d="M4,54 C40,52 58,34 95,30 C130,26 155,10 216,8"
                  fill="none"
                  stroke="url(#studentCurve)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="95" cy="30" r="4" fill="#60A5FA" />
                <circle cx="168" cy="14" r="4" fill="#22D3EE" />
              </svg>
              <div className="mt-1 flex justify-between font-mono text-[9px] text-slate-300">
                <span>Feature Analysis</span>
                <span className="text-cyan-300">Prediction Pipeline</span>
              </div>
            </div>
          </div>
        );

      case 'retail-demand-basket-analysis':
        return (
          <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0B1F2A] via-[#101829] to-[#080E18] p-5 text-white">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/20 px-2.5 py-0.5 font-mono text-[10px] text-cyan-200">
                <ShoppingBasket className="h-3 w-3" />
                Market Basket Affinity
              </span>
              <BarChart3 className="h-4 w-4 text-cyan-300" />
            </div>

            <div className="my-auto grid grid-cols-4 gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] p-3 transition-transform duration-500 group-hover:scale-[1.03]">
              {[0.25, 0.75, 0.45, 0.9, 0.65, 0.3, 0.85, 0.5, 0.4, 0.95, 0.35, 0.7].map(
                (alpha, idx) => (
                  <div
                    key={idx}
                    className="h-6 rounded-md border border-white/5"
                    style={{
                      backgroundColor: `rgba(34, 211, 238, ${alpha * 0.65})`,
                    }}
                  />
                ),
              )}
            </div>
          </div>
        );

      case 'smart-agriculture-ai':
      default:
        return (
          <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#121D1A] via-[#121629] to-[#0A0D16] p-5 text-white">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] text-emerald-200">
                <Sprout className="h-3 w-3" />
                AgriTech Random Forest
              </span>
              <span className="font-mono text-[10px] text-violet-300">Precision AI</span>
            </div>

            <div className="my-auto grid grid-cols-2 gap-2.5 pt-3 transition-transform duration-500 group-hover:-translate-y-1">
              <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-3">
                <span className="font-mono text-[10px] text-emerald-300">Crop Signals</span>
                <div className="mt-2 space-y-1.5">
                  <div className="h-1.5 w-full rounded bg-emerald-400/50" />
                  <div className="h-1.5 w-3/4 rounded bg-white/20" />
                </div>
              </div>
              <div className="rounded-xl border border-violet-400/20 bg-violet-500/10 p-3">
                <span className="font-mono text-[10px] text-violet-200">RF Inference</span>
                <div className="mt-2 space-y-1.5">
                  <div className="h-1.5 w-4/5 rounded bg-violet-400/50" />
                  <div className="h-1.5 w-2/3 rounded bg-white/20" />
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className={`relative w-full overflow-hidden ${
        compact ? 'h-48 sm:h-52' : 'h-56 sm:h-64'
      }`}
    >
      {renderArtwork()}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
      />
    </div>
  );
};
