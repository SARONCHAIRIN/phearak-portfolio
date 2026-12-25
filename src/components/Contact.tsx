import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {useCallback, useRef, useState} from 'react';
import {portfolioData, type SocialLinkItem} from '../data/portfolio';
import {Reveal} from './Reveal';

interface ContactProps {
  onMissingLink: (label: string) => void;
}

const SOCIAL_ICONS: Record<SocialLinkItem['id'], typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  telegram: Send,
};

export function Contact({onMissingLink}: ContactProps) {
  const {personal, socials} = portfolioData;
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const timerRef = useRef<number | null>(null);

  const copyText = useCallback(async (text: string, field: 'email' | 'phone') => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedField(field);
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopiedField(null);
      }, 2400);
    } catch {
      setCopiedField(null);
    }
  }, []);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 border-t border-[#6D28D9]/12 bg-[#F4EEFF]/60 py-20 sm:py-24 dark:border-white/8 dark:bg-[#080512]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-10 h-72 w-72 rounded-full bg-[#FB8159]/15 blur-[120px] dark:bg-[#FB8159]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-10 h-64 w-64 rounded-full bg-[#9B5DE5]/15 blur-[110px] dark:bg-[#9B5DE5]/20"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#7C3AED] dark:text-[#F5A07A]">
                Get in Touch
              </p>
              <h2
                id="contact-heading"
                className="font-display mt-2 text-3xl font-bold tracking-tight text-[#170F2B] sm:text-4xl dark:text-white"
              >
                Contact
              </h2>
              <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-[#4F436E] dark:text-[#D5C9EE]">
                {personal.seekingNote} Feel free to reach out directly by email or phone.
              </p>

              <div className="mt-6 flex items-start gap-2.5 text-sm text-[#4F436E] dark:text-[#D5C9EE]">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9B5DE5] dark:text-[#F5A07A]"
                  aria-hidden="true"
                />
                <span>{personal.district}</span>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {/* Primary Email card */}
              <div className="glass-panel rounded-2xl p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#6B5B91] dark:text-[#A898C9]">Email</p>
                    <a
                      href={`mailto:${personal.email}`}
                      className="font-display mt-1 inline-flex items-center gap-2 text-base font-semibold break-all text-[#170F2B] transition-colors hover:text-[#7C3AED] sm:text-lg dark:text-white dark:hover:text-[#F5A07A]"
                    >
                      <Mail
                        className="h-5 w-5 shrink-0 text-[#9B5DE5] dark:text-[#C4A1FF]"
                        aria-hidden="true"
                      />
                      {personal.email}
                    </a>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => copyText(personal.email, 'email')}
                      aria-label={
                        copiedField === 'email' ? 'Email address copied' : 'Copy email address'
                      }
                      className="glass-pill inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap text-[#2E1065] transition-colors hover:text-[#7C3AED] dark:text-white dark:hover:text-[#F5A07A]"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${personal.email}`}
                      className="theme-gradient-bg theme-gradient-bg-hover inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold whitespace-nowrap text-[#190B2F] shadow-sm transition-transform hover:scale-[1.02] dark:text-white"
                    >
                      Send Email
                    </a>
                  </div>
                </div>
              </div>

              {/* Phone card */}
              <div className="glass-panel rounded-2xl p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#6B5B91] dark:text-[#A898C9]">Phone</p>
                    <a
                      href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                      className="font-display mt-1 inline-flex items-center gap-2 text-base font-semibold text-[#170F2B] tabular-nums transition-colors hover:text-[#7C3AED] sm:text-lg dark:text-white dark:hover:text-[#F5A07A]"
                    >
                      <Phone
                        className="h-5 w-5 shrink-0 text-[#9B5DE5] dark:text-[#F5A07A]"
                        aria-hidden="true"
                      />
                      {personal.phone}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => copyText(personal.phone, 'phone')}
                    aria-label={
                      copiedField === 'phone' ? 'Phone number copied' : 'Copy phone number'
                    }
                    className="glass-pill inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap text-[#2E1065] transition-colors hover:text-[#7C3AED] sm:self-auto dark:text-white dark:hover:text-[#F5A07A]"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Live region for screen readers */}
              <p aria-live="polite" className="sr-only">
                {copiedField === 'email'
                  ? 'Email address copied to clipboard.'
                  : copiedField === 'phone'
                    ? 'Phone number copied to clipboard.'
                    : ''}
              </p>

              {/* Social links */}
              <div className="grid gap-3 pt-2 sm:grid-cols-3">
                {socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.id];
                  if (social.url) {
                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-panel flex min-h-12 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-[#2E1065] transition-colors hover:border-[#C4A1FF]/50 hover:text-[#7C3AED] dark:text-white dark:hover:text-[#F5A07A]"
                      >
                        <Icon
                          className="h-4 w-4 shrink-0 text-[#9B5DE5] dark:text-[#C4A1FF]"
                          aria-hidden="true"
                        />
                        <span>{social.label}</span>
                      </a>
                    );
                  }
                  return (
                    <button
                      key={social.id}
                      type="button"
                      onClick={() => onMissingLink(`${social.label} profile link`)}
                      className="glass-panel flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium text-[#2E1065] transition-colors hover:border-[#C4A1FF]/50 hover:text-[#7C3AED] dark:text-white dark:hover:text-[#F5A07A]"
                    >
                      <Icon
                        className="h-4 w-4 shrink-0 text-[#9B5DE5] dark:text-[#C4A1FF]"
                        aria-hidden="true"
                      />
                      <span>{social.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
