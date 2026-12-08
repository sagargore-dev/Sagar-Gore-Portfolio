import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
  ShieldCheck,
  Youtube,
} from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { personalInfo } from '../../data/portfolioData';
import { MagneticButton } from '../common/MagneticButton';
import { SectionHeading } from '../common/SectionHeading';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  botTrap: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; text: string }
  | { type: 'error'; text: string };

const COOLDOWN_MS = 10_000;

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
    botTrap: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const lastSubmittedAtRef = useRef<number>(0);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    } else if (form.message.trim().length > 2000) {
      next.message = 'Message must be 2000 characters or fewer.';
    }
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field !== 'botTrap' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Spam protection: honeypot trap
    if (form.botTrap.trim().length > 0) {
      setStatus({
        type: 'error',
        text: 'Automated submission blocked.',
      });
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    const now = Date.now();
    if (now - lastSubmittedAtRef.current < COOLDOWN_MS) {
      setStatus({
        type: 'error',
        text: 'Please wait a few seconds before sending another message.',
      });
      return;
    }

    const endpoint = portfolioConfig.contactFormEndpoint;
    if (!endpoint) {
      setStatus({
        type: 'error',
        text: 'Contact backend endpoint is not configured yet. Configure VITE_CONTACT_ENDPOINT in .env (e.g., Formspree, Web3Forms, or your backend API) to enable live message delivery, or connect directly on LinkedIn.',
      });
      return;
    }

    setStatus({ type: 'submitting' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          _gotcha: form.botTrap,
        }),
      });

      if (!response.ok) {
        throw new Error(`Form service returned status ${response.status}`);
      }

      lastSubmittedAtRef.current = Date.now();
      setForm({ name: '', email: '', subject: '', message: '', botTrap: '' });
      setErrors({});
      setStatus({
        type: 'success',
        text: 'Message delivered successfully. Thank you for reaching out!',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        text:
          err instanceof Error
            ? `Unable to deliver message (${err.message}). Please try again or reach out via LinkedIn.`
            : 'Unable to deliver message. Please try again later.',
      });
    }
  };

  const handleCopyEmail = async () => {
    if (!portfolioConfig.contactEmail) return;
    try {
      await navigator.clipboard.writeText(portfolioConfig.contactEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const socialCards = [
    {
      name: 'GitHub',
      handle: '@sagargore-dev',
      href: personalInfo.socials.github,
      Icon: Github,
    },
    {
      name: 'LinkedIn',
      handle: 'sagar-gore-developer',
      href: personalInfo.socials.linkedin,
      Icon: Linkedin,
    },
    {
      name: 'Instagram',
      handle: '@sagar_gore_96k',
      href: personalInfo.socials.instagram,
      Icon: Instagram,
    },
    {
      name: 'YouTube',
      handle: '@nexoragaming-96k',
      href: personalInfo.socials.youtube,
      Icon: Youtube,
    },
  ];

  return (
    <section id="contact" className="relative py-16 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="section-divider absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Have an idea?"
          highlight="Let's build something amazing together."
          subtitle="Open to full-stack development roles, software engineering collaborations, and data science projects."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-panel border-gradient rounded-3xl p-5 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-company-website">Website</label>
                <input
                  id="contact-company-website"
                  name="_gotcha"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.botTrap}
                  onChange={(e) => handleChange('botTrap', e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:focus:border-cyan-400"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:focus:border-cyan-400"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-500">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Project collaboration, internship, or inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full rounded-xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:focus:border-cyan-400"
                />
                {errors.subject && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-500">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-300"
                  >
                    Message
                  </label>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {form.message.length}/2000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxLength={2000}
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell me about what you want to build..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-none rounded-xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:focus:border-cyan-400"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-500">
                    {errors.message}
                  </p>
                )}
              </div>

              {status.type === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/15 p-3.5 text-xs text-emerald-700 dark:text-emerald-200 sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/15 p-3.5 text-xs text-rose-700 dark:text-rose-200 sm:text-sm"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  <span>{status.text}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <MagneticButton
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>{status.type === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </MagneticButton>

                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                  Honeypot spam protection enabled
                </span>
              </div>
            </form>
          </motion.div>

          {/* Direct Channels & Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            {/* Conditional Email Card (only shown when real email configured) */}
            {portfolioConfig.contactEmail && (
              <div className="glass-panel border-gradient rounded-3xl p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 dark:text-cyan-300">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[11px] text-slate-500 uppercase dark:text-slate-400">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${portfolioConfig.contactEmail}`}
                        className="block break-all font-display text-sm font-bold text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-cyan-300 sm:break-normal sm:text-base"
                      >
                        {portfolioConfig.contactEmail}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-300/70 text-slate-600 transition hover:border-blue-500/40 dark:border-white/10 dark:text-slate-300"
                  >
                    {copiedEmail ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            )}

            <div className="glass-panel border-gradient flex-1 rounded-3xl p-5 sm:p-7">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Connect Across Platforms
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Reach out directly on LinkedIn, inspect source code on GitHub, or follow updates across social channels.
              </p>

              <div className="mt-6 space-y-3">
                {socialCards.map(({ name, handle, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/75 p-4 transition hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-glow dark:border-white/10 dark:bg-[#141925]/70"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-100/80 text-blue-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          {name}
                        </p>
                        <p className="truncate font-mono text-xs text-slate-500 dark:text-slate-400">
                          {handle}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-cyan-400" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
