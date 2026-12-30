import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { z } from 'zod';
import emailjs from '@emailjs/browser';
import { PROFILE } from '@/data/portfolio';
import { getChannelMark } from './BrandMarks';

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(100),
  email: z.string().trim().email('Please enter a valid email address.').max(255),
  message: z.string().trim().min(10, 'Message should be at least 10 characters.').max(1500),
});

const CHANNELS = [
  { label: 'GitHub', value: `github.com/${PROFILE.githubHandle}`, href: PROFILE.githubUrl },
  { label: 'LinkedIn', value: 'linkedin.com/in/naveen-r-dev', href: PROFILE.linkedinUrl },
  { label: 'Hugging Face', value: 'huggingface.co/Naveen671', href: PROFILE.huggingfaceUrl },
  { label: 'LeetCode', value: 'leetcode.com/u/TPzIqmrcK5', href: PROFILE.leetcodeUrl },
  { label: 'GeeksforGeeks', value: 'geeksforgeeks.org/user/naveenr09bgm', href: PROFILE.gfgUrl },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<Record<'name' | 'email' | 'message', string>>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mailto' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [mailtoHref, setMailtoHref] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBody, setCopiedBody] = useState(false);

  const buildMailtoUrl = (data: { name: string; email: string; message: string }) => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\n—\n${data.name}\n${data.email}`);
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${PROFILE.email}\nFrom: ${form.name} <${form.email}>\n\n${form.message}`
      );
      setCopiedBody(true);
      window.setTimeout(() => setCopiedBody(false), 1800);
    } catch {
      setCopiedBody(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('');
    setMailtoHref('');

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: Partial<Record<'name' | 'email' | 'message', string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as 'name' | 'email' | 'message';
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      setStatus('error');
      setFeedback('Please fix the highlighted fields above.');
      return;
    }

    setErrors({});
    setStatus('sending');

    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Try EmailJS when configured in deployment environment
    if (SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY) {
      try {
        await emailjs.send(
          SERVICE_ID,
          TEMPLATE_ID,
          {
            from_name: parsed.data.name,
            from_email: parsed.data.email,
            message: parsed.data.message,
            to_name: PROFILE.name,
          },
          PUBLIC_KEY
        );
        setStatus('sent');
        setFeedback('Message delivered. I will reply directly to your email.');
        setForm({ name: '', email: '', message: '' });
        return;
      } catch {
        // Fall through cleanly to mailto app launch
      }
    }

    const contactData: { name: string; email: string; message: string } = {
      name: parsed.data.name ?? form.name.trim(),
      email: parsed.data.email ?? form.email.trim(),
      message: parsed.data.message ?? form.message.trim(),
    };

    // Fallback: compose directly in the user's default mail app
    const url = buildMailtoUrl(contactData);
    setMailtoHref(url);
    setStatus('mailto');
    setFeedback(
      'Opening your email app with this message pre-filled. If nothing opened, use the button below or copy the draft.'
    );
    window.location.href = url;
  };

  return (
    <section id="contact" className="section-shell">
      <div className="editorial-container">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left direct contact column */}
          <div className="min-w-0 lg:col-span-5">
            <span className="section-kicker">06 · Contact</span>
            <h2 className="section-heading mt-2">Start a conversation</h2>
            <p className="prose-measure mt-4 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
              Reach out about AI automation architecture, document reasoning pipelines, agent
              reliability, or full-stack engineering roles.
            </p>

            {/* Un-truncated email with copy control */}
            <div className="mt-8 border-y border-[var(--rule-strong)] py-4">
              <span className="block font-mono-tech text-[10.5px] uppercase tracking-[0.07em] text-[var(--ink-muted)] mb-1.5">
                Direct Email
              </span>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono-tech text-[14px] font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.05em] text-[var(--accent)] hover:underline underline-offset-4 shrink-0"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={13} aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Channel links ledger (phone removed) */}
            <ul className="mt-4 divide-y divide-[var(--rule)]">
              {CHANNELS.map((ch) => {
                const Mark = getChannelMark(ch.label);
                return (
                  <li key={ch.label}>
                    <a
                      href={ch.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-3 text-sm hover:text-[var(--accent)] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2 font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
                        {Mark && <Mark size={15} className="shrink-0" />}
                        {ch.label}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11.5px] text-[var(--ink-muted)] group-hover:text-[var(--accent)] truncate">
                        {ch.value}
                        <ArrowUpRight size={13} className="shrink-0" aria-hidden="true" />
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right accessible message form */}
          <div className="min-w-0 lg:col-span-7 lg:pl-8 lg:border-l border-[var(--rule)]">
            <h3 className="font-display text-[1.4rem] font-medium text-[var(--ink)]">
              Send a message
            </h3>
            <p className="mt-1 text-[13.5px] text-[var(--ink-muted)]">
              Submits via EmailJS when configured, or opens your mail app pre-filled directly to{' '}
              <span className="font-mono-tech text-[12px] text-[var(--ink)]">{PROFILE.email}</span>.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--ink-secondary)] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full h-11 px-3 border border-[var(--rule-strong)] bg-[var(--bg-elevated)] text-[14.5px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)]"
                    style={{ borderRadius: 'var(--radius-sm)' }}
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-[12px] text-[var(--accent)]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--ink-secondary)] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full h-11 px-3 border border-[var(--rule-strong)] bg-[var(--bg-elevated)] text-[14.5px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)]"
                    style={{ borderRadius: 'var(--radius-sm)' }}
                    placeholder="you@company.com"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-[12px] text-[var(--accent)]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--ink-secondary)] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full p-3 border border-[var(--rule-strong)] bg-[var(--bg-elevated)] text-[14.5px] leading-[1.6] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] resize-y"
                  style={{ borderRadius: 'var(--radius-sm)' }}
                  placeholder="Share context on the role, system, or problem you want to discuss."
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-[12px] text-[var(--accent)]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary-ed disabled:opacity-60"
                >
                  <Send size={15} aria-hidden="true" />
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>

                {status === 'mailto' && mailtoHref && (
                  <>
                    <a href={mailtoHref} className="btn-secondary-ed">
                      <Mail size={15} aria-hidden="true" />
                      Open Email App
                    </a>
                    <button type="button" onClick={copyDraft} className="btn-secondary-ed">
                      {copiedBody ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                      {copiedBody ? 'Draft Copied' : 'Copy Draft'}
                    </button>
                  </>
                )}
              </div>

              {feedback && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-[13px] ${
                    status === 'sent'
                      ? 'text-[var(--status-ok)]'
                      : status === 'mailto'
                        ? 'text-[var(--ink-secondary)]'
                        : 'text-[var(--accent)]'
                  }`}
                >
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
