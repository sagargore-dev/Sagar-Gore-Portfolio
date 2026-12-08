import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ImagePlus, ShieldCheck, X, ZoomIn } from 'lucide-react';
import { CertificationItem, certificationsData } from '../../data/portfolioData';
import { OrgLogo } from '../common/OrgLogo';
import { SectionHeading } from '../common/SectionHeading';
import { TiltCard } from '../common/TiltCard';

const CertificateImageFrame: React.FC<{ cert: CertificationItem }> = ({ cert }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src={cert.placeholderImage}
        alt={`${cert.title} certificate`}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0E1525] via-[#141925] to-[#08090D] px-5 py-4 text-center text-white">
      <div
        aria-hidden="true"
        className="absolute inset-3 rounded-xl border border-dashed border-cyan-400/25"
      />
      <OrgLogo id={cert.id} className="relative z-10 h-11 w-11" />
      <p className="relative z-10 mt-2.5 font-display text-xs font-semibold tracking-wide text-slate-200">
        {cert.issuer}
      </p>
      <div className="relative z-10 mt-1.5 flex max-w-full flex-wrap items-center justify-center gap-1 font-mono text-[10px] leading-snug text-slate-400">
        <span className="inline-flex items-center gap-1">
          <ImagePlus className="h-3 w-3 shrink-0 text-blue-400" />
          <span>Drop scan:</span>
        </span>
        <code className="max-w-full truncate rounded bg-white/[0.05] px-1.5 py-0.5 text-cyan-300">
          {cert.placeholderImage.split('/').pop()}
        </code>
      </div>
    </div>
  );
};

export const CertificationsSection: React.FC = () => {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  return (
    <section id="certifications" className="relative py-16 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="section-divider absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications & Achievements"
          title="Verified programs &"
          highlight="technical credentials."
          subtitle="Internship programs and technical training credentials. Each frame automatically renders your official certificate scan once placed in public/assets/certificates/."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="h-full"
            >
              <TiltCard
                spotlightColor="rgba(6, 182, 212, 0.16)"
                maxTilt={5}
                className="glass-panel border-gradient group flex h-full flex-col rounded-3xl transition-shadow hover:shadow-glow"
              >
                <div className="relative h-44 shrink-0 overflow-hidden rounded-t-3xl border-b border-slate-200/70 dark:border-white/10">
                  <CertificateImageFrame cert={cert} />
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    aria-label={`Preview ${cert.title} certificate`}
                    className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-black/80 px-3.5 py-2 text-xs font-semibold text-white shadow-lg">
                      <ZoomIn className="h-3.5 w-3.5 text-cyan-300" />
                      Preview Credential
                    </span>
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium text-blue-600 dark:text-cyan-300">
                        {cert.category}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-300">
                        <ShieldCheck className="h-3 w-3" />
                        {cert.verifiedStatus}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {cert.issuer} • {cert.periodOrScope}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {cert.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="mt-5 inline-flex min-h-[40px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200/80 bg-slate-100/70 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:text-cyan-300"
                  >
                    <ZoomIn className="h-3.5 w-3.5 shrink-0" />
                    <span>View Certificate Frame</span>
                  </button>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-strong relative w-full max-w-2xl overflow-hidden rounded-3xl p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/60 text-slate-600 transition hover:text-blue-500 dark:border-white/10 dark:text-slate-300 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="h-64 overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10 sm:h-72">
                <CertificateImageFrame cert={activeCert} />
              </div>

              <div className="mt-5">
                <span className="font-mono text-xs text-cyan-500">{activeCert.category}</span>
                <h3
                  id="cert-modal-title"
                  className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white"
                >
                  {activeCert.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {activeCert.issuer} • {activeCert.periodOrScope}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeCert.summary}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
