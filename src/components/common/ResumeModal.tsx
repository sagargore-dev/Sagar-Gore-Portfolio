import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileCheck2, FileText, GraduationCap, Info, Layers, X } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { experienceData, personalInfo, skillsData } from '../../data/portfolioData';

export function useResumeDownload() {
  const [modalOpen, setModalOpen] = useState(false);
  const [checking, setChecking] = useState(false);
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);

  const handleDownloadResume = useCallback(async () => {
    setChecking(true);
    try {
      const response = await fetch(portfolioConfig.resumePdfUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      const isPdf = response.ok && contentType.toLowerCase().includes('application/pdf');

      if (isPdf) {
        setPdfAvailable(true);
        const link = document.createElement('a');
        link.href = portfolioConfig.resumePdfUrl;
        link.download = portfolioConfig.resumeFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        setPdfAvailable(false);
        setModalOpen(true);
      }
    } catch {
      setPdfAvailable(false);
      setModalOpen(true);
    } finally {
      setChecking(false);
    }
  }, []);

  return {
    modalOpen,
    setModalOpen,
    checking,
    pdfAvailable,
    handleDownloadResume,
  };
}

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  pdfAvailable: boolean | null;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose, pdfAvailable }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const uniqueSkills = Array.from(new Set(skillsData.map((s) => s.name)));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/60 text-slate-600 transition hover:border-blue-500/50 hover:text-blue-500 dark:border-white/10 dark:text-slate-300 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-500 dark:text-cyan-300">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h3
                  id="resume-modal-title"
                  className="font-display text-xl font-bold text-slate-900 dark:text-white"
                >
                  Resume Overview — {personalInfo.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {personalInfo.title}
                </p>
              </div>
            </div>

            {pdfAvailable === false && (
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-800 dark:text-amber-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <div>
                  <p className="font-semibold">Resume PDF Not Attached Yet</p>
                  <p className="mt-1 text-xs leading-relaxed opacity-90">
                    Place your real PDF resume at{' '}
                    <code className="rounded bg-black/15 px-1.5 py-0.5 font-mono text-[11px] dark:bg-white/10">
                      public{portfolioConfig.resumePdfUrl}
                    </code>{' '}
                    and clicking <strong>Download Resume</strong> will immediately download the file.
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-5 text-sm text-slate-700 dark:text-slate-300">
              <div className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <p className="leading-relaxed">{personalInfo.professionalSummary}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200/70 p-4 dark:border-white/10">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-500 uppercase dark:text-cyan-300">
                    <GraduationCap className="h-4 w-4" />
                    Education
                  </div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {personalInfo.education.degree}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {personalInfo.education.university}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {personalInfo.education.college} • {personalInfo.education.duration}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/70 p-4 dark:border-white/10">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-500 uppercase dark:text-violet-300">
                    <FileCheck2 className="h-4 w-4" />
                    Programs & Training
                  </div>
                  <ul className="space-y-1 text-xs">
                    {experienceData.slice(0, 4).map((item) => (
                      <li key={item.id} className="truncate">
                        <span className="font-medium text-slate-900 dark:text-white">
                          {item.organization}
                        </span>{' '}
                        <span className="text-slate-500 dark:text-slate-400">
                          ({item.kind})
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-cyan-600 uppercase dark:text-cyan-300">
                  <Layers className="h-4 w-4" />
                  Verified Technical Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {uniqueSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
