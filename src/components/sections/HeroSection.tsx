import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Cpu,
  Database,
  Download,
  Github,
  Instagram,
  Layers,
  Linkedin,
  Send,
  Sparkles,
  Terminal,
  Youtube,
} from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { personalInfo } from '../../data/portfolioData';
import { useTheme } from '../../context/ThemeContext';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { useTypewriter } from '../../hooks/useTypewriter';
import { MagneticButton } from '../common/MagneticButton';
import { TiltCard } from '../common/TiltCard';

interface HeroSectionProps {
  onDownloadResume: () => void;
  resumeLoading: boolean;
}

const floatingTechs = [
  { label: 'React', icon: Code2, pos: '-top-4 -left-3 xl:-left-6', delay: 0, color: 'text-cyan-600 dark:text-cyan-400' },
  { label: 'Python', icon: Terminal, pos: '-top-4 right-3 xl:-right-4', delay: 0.9, color: 'text-blue-600 dark:text-blue-400' },
  { label: 'Node & Express', icon: Layers, pos: 'top-[38%] -left-4 xl:-left-8', delay: 1.6, color: 'text-emerald-600 dark:text-emerald-400' },
  { label: 'AI / ML', icon: Cpu, pos: 'top-[42%] -right-3 xl:-right-7', delay: 0.5, color: 'text-violet-600 dark:text-violet-400' },
  { label: 'SQL & Mongo', icon: Database, pos: '-bottom-4 right-5', delay: 1.2, color: 'text-sky-600 dark:text-sky-400' },
] as const;

const CharacterReveal: React.FC<{
  text: string;
  startIndex?: number;
  className?: string;
  reducedMotion: boolean;
}> = ({ text, startIndex = 0, className = '', reducedMotion }) => {
  return (
    <span className={className}>
      {Array.from(text).map((char, idx) => (
        <motion.span
          key={`${startIndex + idx}-${char}`}
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : {
                  duration: 0.36,
                  delay: Math.min((startIndex + idx) * 0.024, 0.55),
                  ease: [0.22, 1, 0.36, 1],
                }
          }
          className="inline-block"
          style={{ whiteSpace: char === ' ' ? 'pre' : undefined }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onDownloadResume,
  resumeLoading,
}) => {
  const { theme } = useTheme();
  const reducedMotion = useReducedMotionPref();
  const typedRole = useTypewriter(personalInfo.animatedTitles);
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const headlineGroupRef = useRef<HTMLDivElement>(null);

  const [mouseSpotlight, setMouseSpotlight] = useState({ x: 50, y: 35 });
  const [photoLoaded, setPhotoLoaded] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const cardParallaxY = useTransform(scrollYProgress, [0, 1], [0, 44]);

  // GSAP subtle entrance for hero supporting blocks (non-blocking)
  useEffect(() => {
    if (reducedMotion || !headlineGroupRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.075,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, headlineGroupRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  // Interactive constellation particle network (automatically pauses when offscreen or hidden)
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const pointer = { x: -9999, y: -9999 };
    const isNarrow = width < 640;
    const particleCount = isNarrow
      ? Math.min(20, Math.max(12, Math.floor((width * height) / 36000)))
      : Math.min(44, Math.max(20, Math.floor((width * height) / 29000)));

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      radius: Math.random() * 1.5 + 0.9,
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const onMouseLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const draw = () => {
      if (!isVisible || !isTabActive) {
        animationId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const isDark = theme === 'dark';
      const nodeColor = isDark ? 'rgba(96, 165, 250, 0.56)' : 'rgba(37, 99, 235, 0.32)';
      const lineRGB = isDark ? '139, 92, 246' : '59, 130, 246';
      const pointerRGB = isDark ? '34, 211, 238' : '37, 99, 235';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const dxP = pointer.x - p.x;
        const dyP = pointer.y - p.y;
        const distP = Math.hypot(dxP, dyP);
        if (distP < 150 && distP > 1) {
          p.x += (dxP / distP) * 0.32;
          p.y += (dyP / distP) * 0.32;

          ctx.beginPath();
          ctx.strokeStyle = `rgba(${pointerRGB}, ${(1 - distP / 150) * 0.32})`;
          ctx.lineWidth = 1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 126) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - dist / 126) * (isDark ? 0.2 : 0.13)})`;
            ctx.lineWidth = 0.85;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      animationId = window.requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (!animationId && isVisible && isTabActive) {
        animationId = window.requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) startLoop();
      },
      { threshold: 0.02 },
    );
    observer.observe(section);

    const onVisibilityChange = () => {
      isTabActive = !document.hidden;
      if (isTabActive) startLoop();
    };

    window.addEventListener('resize', onResize);
    section.addEventListener('mousemove', onMouseMove, { passive: true });
    section.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);

    startLoop();

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      section.removeEventListener('mousemove', onMouseMove);
      section.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [theme, reducedMotion]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMouseSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const socialItems = [
    { label: 'GitHub', href: personalInfo.socials.github, Icon: Github },
    { label: 'LinkedIn', href: personalInfo.socials.linkedin, Icon: Linkedin },
    { label: 'Instagram', href: personalInfo.socials.instagram, Icon: Instagram },
    { label: 'YouTube', href: personalInfo.socials.youtube, Icon: Youtube },
  ];

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleHeroMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-14 sm:pt-32 sm:pb-20"
    >
      {/* Dot Matrix + Parallax Animated Aurora Orbs */}
      <div aria-hidden="true" className="bg-dot-grid pointer-events-none absolute inset-0 opacity-70" />

      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: bgParallaxY }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-pulse-slow absolute -top-32 left-1/4 h-[460px] w-[460px] rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="animate-pulse-slow absolute top-1/3 -right-20 h-[420px] w-[420px] rounded-full bg-violet-600/20 blur-[140px]" />
        <div className="animate-pulse-slow absolute -bottom-24 left-10 h-[360px] w-[360px] rounded-full bg-cyan-500/15 blur-[120px]" />
      </motion.div>

      {/* Mouse-Following Ambient Gradient */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(640px circle at ${mouseSpotlight.x}% ${mouseSpotlight.y}%, rgba(59, 130, 246, 0.14), rgba(139, 92, 246, 0.06) 40%, transparent 72%)`,
          }}
        />
      )}

      {/* Interactive Particle Constellation Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Hero Text Column */}
          <div ref={headlineGroupRef} className="min-w-0 lg:col-span-7">
            {/* Availability & Academic Badges */}
            <div className="hero-stagger mb-5 flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>Open to Software &amp; Full Stack Roles</span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-700 dark:border-cyan-400/25 dark:bg-cyan-500/10 dark:text-cyan-300">
                <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                <span>B.Sc. Computer Science • SPPU (2026)</span>
              </div>
            </div>

            {/* Smooth Character-by-Character Hero Heading + Animated Gradient */}
            <h1 className="font-display text-[2.1rem] leading-[1.12] font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl xl:text-[4.15rem] xl:leading-[1.08]">
              <span className="sr-only">Hi, I&apos;m Sagar Gore.</span>
              <span aria-hidden="true">
                <CharacterReveal text="Hi, I'm " startIndex={0} reducedMotion={reducedMotion} />
                <CharacterReveal
                  text="Sagar Gore."
                  startIndex={8}
                  reducedMotion={reducedMotion}
                  className="text-gradient animate-gradient-shift"
                />
              </span>
            </h1>

            {/* Typewriter Rotating Title */}
            <div className="hero-stagger mt-4 flex min-h-[2.75rem] items-center sm:min-h-[3.25rem]">
              <p className="font-display text-lg font-semibold text-slate-700 dark:text-slate-200 sm:text-2xl md:text-[1.7rem]">
                <span className="mr-2 font-mono text-sm text-blue-600 dark:text-cyan-400">&gt;_</span>
                <span>{typedRole}</span>
                <span
                  aria-hidden="true"
                  className="animate-caret ml-1 inline-block h-5 w-[2.5px] translate-y-1 bg-blue-600 dark:bg-cyan-400 sm:h-7"
                />
              </p>
            </div>

            <p className="hero-stagger mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300/90 sm:mt-5 sm:text-lg">
              {personalInfo.heroSubtitle}
            </p>

            {/* Primary Hero CTA Buttons */}
            <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5">
              <MagneticButton
                onClick={() => scrollTo('projects')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 sm:px-6 sm:py-3.5"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                onClick={onDownloadResume}
                disabled={resumeLoading}
                className="glass-panel inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-500/50 hover:text-blue-600 dark:text-white dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 sm:px-5 sm:py-3.5"
              >
                <Download className="h-4 w-4" />
                <span>{resumeLoading ? 'Checking PDF...' : 'Download Resume'}</span>
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo('contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300/80 bg-transparent px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-600 dark:border-white/15 dark:text-slate-200 dark:hover:text-violet-300 sm:px-5 sm:py-3.5"
              >
                <Send className="h-4 w-4" />
                <span>Let&apos;s Connect</span>
              </MagneticButton>
            </div>

            {/* Social Strip */}
            <div className="hero-stagger mt-7 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
              <span className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Connect:
              </span>
              {socialItems.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Sagar Gore on ${label}`}
                  className="glass-panel inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-blue-600 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* 3D Identity & Profile Card Column */}
          <motion.div
            style={reducedMotion ? undefined : { y: cardParallaxY }}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[390px] sm:max-w-md lg:col-span-5"
          >
            {/* Geometric Wireframe Halo behind Card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 rounded-[2rem] bg-gradient-to-tr from-blue-500/20 via-violet-500/20 to-cyan-400/20 blur-2xl"
            />

            {/* Floating Tech Badges on lg+ screens (never overflows narrow viewports) */}
            {floatingTechs.map((tech) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={tech.label}
                  animate={
                    reducedMotion
                      ? undefined
                      : {
                          y: [0, -7, 0],
                        }
                  }
                  transition={{
                    duration: 4.8,
                    delay: tech.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className={`glass-panel-strong pointer-events-none absolute z-20 hidden items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold shadow-lg lg:flex ${tech.pos}`}
                >
                  <Icon className={`h-3.5 w-3.5 ${tech.color}`} />
                  <span className="text-slate-800 dark:text-slate-200">{tech.label}</span>
                </motion.div>
              );
            })}

            <TiltCard
              spotlightColor="rgba(34, 211, 238, 0.2)"
              maxTilt={7}
              className="glass-panel-strong border-gradient rounded-3xl p-5 shadow-2xl sm:p-7"
            >
              {/* Top Window Status Bar */}
              <div className="mb-5 flex items-center justify-between border-b border-slate-200/70 pb-3.5 dark:border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  developer.identity
                </span>
              </div>

              {/* Studio Profile Portrait Frame */}
              <div className="relative mx-auto aspect-square w-44 overflow-hidden rounded-2xl border border-blue-500/25 bg-gradient-to-br from-slate-900 via-[#141925] to-[#08090D] shadow-inner dark:border-white/15 sm:w-56">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10"
                />
                {photoLoaded ? (
                  <picture>
                    <source srcSet="/assets/profile.webp" type="image/webp" />
                    <img
                      src={portfolioConfig.profileImageUrl}
                      alt="Sagar Gore portrait"
                      width={512}
                      height={512}
                      loading="eager"
                      decoding="async"
                      onError={() => setPhotoLoaded(false)}
                      className="h-full w-full object-cover object-top"
                    />
                  </picture>
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-4 text-center">
                    <div
                      aria-hidden="true"
                      className="absolute inset-3 rounded-xl border border-dashed border-cyan-400/25"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute h-36 w-36 rounded-full border border-blue-500/25"
                    />
                    <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] shadow-glow">
                      <span className="font-display text-3xl font-bold text-gradient">SG</span>
                    </div>
                    <p className="relative z-10 mt-3 font-mono text-[11px] tracking-wider text-slate-300">
                      PROFILE PHOTO SLOT
                    </p>
                  </div>
                )}
              </div>

              {/* Compact Stack Strip for Mobile/Tablet where floating chips are hidden */}
              <div className="mt-4 flex flex-wrap justify-center gap-1.5 lg:hidden">
                {['React', 'Python', 'Node.js', 'Java', 'AI / ML'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200/80 bg-slate-100/80 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Compact Code-Styled Metadata Card */}
              <div className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-100/75 p-3.5 font-mono text-[11px] dark:border-white/10 dark:bg-black/35 sm:mt-5 sm:p-4 sm:text-xs">
                <div className="flex items-center justify-between gap-2 text-slate-500 dark:text-slate-400">
                  <span>role</span>
                  <span className="truncate text-blue-600 dark:text-cyan-300">&quot;Full Stack &amp; Data&quot;</span>
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2 text-slate-500 dark:text-slate-400">
                  <span>degree</span>
                  <span className="truncate text-slate-800 dark:text-slate-200">&quot;B.Sc. CS (2026)&quot;</span>
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2 text-slate-500 dark:text-slate-400">
                  <span>university</span>
                  <span className="truncate text-violet-600 dark:text-violet-300">&quot;SPPU • SDM Newasa&quot;</span>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* Scroll-Down Indicator */}
        <div className="mt-10 flex justify-center sm:mt-14">
          <button
            type="button"
            onClick={() => scrollTo('about')}
            aria-label="Scroll to About section"
            className="group flex flex-col items-center gap-2 text-xs font-medium tracking-widest text-slate-500 uppercase transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-300"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/80 dark:border-white/15 group-hover:border-blue-500/60 dark:group-hover:border-cyan-400/60"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
};
