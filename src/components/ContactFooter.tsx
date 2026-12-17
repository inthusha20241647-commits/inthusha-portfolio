import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Copy,
  Check,
  Download,
  ArrowUpRight,
} from 'lucide-react';
import { PERSONAL_DETAILS } from '../data/portfolioData';

export const ContactFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_DETAILS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PERSONAL_DETAILS.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <>
      <section
        id="contact"
        className="py-16 sm:py-20 lg:py-24 border-t border-white/[0.06]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal-section rounded-2xl bg-[#101424] border border-white/[0.08] p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Direct Internship Invitation */}
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-[#A78BFA] mb-2">
                  Get In Touch
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance mb-4">
                  Open to Software Engineering &amp; Full-Stack Internships
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-7 max-w-xl">
                  If you are hiring interns who can contribute across full-stack TypeScript/React applications, Java/Node REST APIs, and AI-assisted workflows, I would welcome a conversation.
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={`mailto:${PERSONAL_DETAILS.email}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-gradient-to-r from-[#7C5CFF] to-[#6366F1] hover:from-[#8B5CF6] hover:to-[#6D4AFF] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 shadow-lg shadow-[#7C5CFF]/25"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Email Me</span>
                  </a>

                  <a
                    href={PERSONAL_DETAILS.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-white/15 bg-[#0A0D1A] hover:border-[#7C5CFF]/50 text-slate-100 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150"
                  >
                    <Download className="w-4 h-4 text-[#A78BFA]" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Direct Contact Details & Links */}
              <div className="lg:col-span-6 space-y-3.5">
                {/* Email Row with Copy Action */}
                <div className="rounded-xl bg-[#0A0D1A] border border-white/[0.08] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <a
                    href={`mailto:${PERSONAL_DETAILS.email}`}
                    className="inline-flex items-center gap-3 text-sm text-slate-200 hover:text-white transition-colors min-w-0"
                  >
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#101424] border border-white/[0.08] text-[#A78BFA] shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="truncate font-medium">
                      {PERSONAL_DETAILS.email}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address to clipboard"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-lg bg-[#101424] border border-white/10 hover:border-[#7C5CFF]/50 text-xs font-semibold text-slate-200 hover:text-white whitespace-nowrap shrink-0 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#A78BFA]" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone & Location Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <a
                    href={PERSONAL_DETAILS.phoneHref}
                    className="rounded-xl bg-[#0A0D1A] border border-white/[0.08] hover:border-[#7C5CFF]/40 p-4 flex items-center gap-3 text-sm text-slate-200 hover:text-white transition-colors"
                  >
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#101424] border border-white/[0.08] text-[#A78BFA] shrink-0">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="font-medium tabular-nums">
                      {PERSONAL_DETAILS.phone}
                    </span>
                  </a>

                  <div className="rounded-xl bg-[#0A0D1A] border border-white/[0.08] p-4 flex items-center gap-3 text-sm text-slate-200">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#101424] border border-white/[0.08] text-[#A78BFA] shrink-0">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="font-medium">{PERSONAL_DETAILS.location}</span>
                  </div>
                </div>

                {/* LinkedIn & GitHub Links */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <a
                    href={PERSONAL_DETAILS.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-[#0A0D1A] border border-white/[0.08] hover:border-[#7C5CFF]/40 p-4 flex items-center justify-between text-sm font-medium text-slate-200 hover:text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#101424] border border-white/[0.08] text-[#A78BFA] shrink-0">
                        <Linkedin className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  </a>

                  <a
                    href={PERSONAL_DETAILS.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-[#0A0D1A] border border-white/[0.08] hover:border-[#7C5CFF]/40 p-4 flex items-center justify-between text-sm font-medium text-slate-200 hover:text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#101424] border border-white/[0.08] text-[#A78BFA] shrink-0">
                        <Github className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {PERSONAL_DETAILS.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="#home"
              className="hover:text-slate-200 transition-colors whitespace-nowrap"
            >
              Back to top
            </a>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span>{PERSONAL_DETAILS.location}</span>
          </div>
        </div>
      </footer>
    </>
  );
};
