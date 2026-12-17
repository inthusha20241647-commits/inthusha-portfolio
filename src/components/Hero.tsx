import React, { useState } from 'react';
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
  User,
} from 'lucide-react';
import { PERSONAL_DETAILS } from '../data/portfolioData';

const CORE_STACK_BAR = [
  { name: 'Java 17', short: 'Jv', accent: 'text-amber-300 border-amber-400/25 bg-amber-500/10' },
  { name: 'React 19', short: 'Re', accent: 'text-sky-300 border-sky-400/25 bg-sky-500/10' },
  { name: 'Node.js', short: 'No', accent: 'text-emerald-300 border-emerald-400/25 bg-emerald-500/10' },
  { name: 'PostgreSQL', short: 'Pg', accent: 'text-indigo-300 border-indigo-400/25 bg-indigo-500/10' },
  { name: 'MongoDB', short: 'Mg', accent: 'text-green-300 border-green-400/25 bg-green-500/10' },
  { name: 'Gemini AI', short: 'AI', accent: 'text-violet-300 border-violet-400/25 bg-violet-500/10' },
];

export const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24 overflow-hidden"
    >
      {/* Subtle ambient background gradients matching reference lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-[#7C5CFF]/[0.08] blur-[120px]"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <p className="text-sm font-medium text-[#A78BFA] tracking-wide mb-4">
              {PERSONAL_DETAILS.role}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.1] text-balance mb-5">
              Hi, I&rsquo;m{' '}
              <span className="bg-gradient-to-r from-[#A78BFA] via-[#8B5CF6] to-[#6366F1] bg-clip-text text-transparent">
                {PERSONAL_DETAILS.fullName}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-5">
              {PERSONAL_DETAILS.headline}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-400 mb-8">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#8B5CF6]" aria-hidden="true" />
                <span>{PERSONAL_DETAILS.location}</span>
              </span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>IIT Sri Lanka (University of Westminster, UK)</span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-gradient-to-r from-[#7C5CFF] to-[#6366F1] hover:from-[#8B5CF6] hover:to-[#6D4AFF] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 shadow-lg shadow-[#7C5CFF]/25 hover:-translate-y-0.5"
              >
                <span>View My Projects</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_DETAILS.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg border border-white/15 bg-[#101424] hover:bg-[#161B30] hover:border-[#7C5CFF]/50 text-slate-100 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150"
              >
                <Download className="w-4 h-4 text-[#A78BFA]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              {/* Social & Email Icon Links */}
              <div className="flex items-center gap-2.5 sm:ml-2">
                <a
                  href={PERSONAL_DETAILS.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 bg-[#101424] text-slate-300 hover:text-white hover:border-[#7C5CFF]/50 hover:bg-[#171D34] transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={PERSONAL_DETAILS.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  title="GitHub"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 bg-[#101424] text-slate-300 hover:text-white hover:border-[#7C5CFF]/50 hover:bg-[#171D34] transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${PERSONAL_DETAILS.email}`}
                  aria-label="Send Email to Inthusha Raveendran"
                  title={PERSONAL_DETAILS.email}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 bg-[#101424] text-slate-300 hover:text-white hover:border-[#7C5CFF]/50 hover:bg-[#171D34] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Core Technologies Strip */}
            <div className="w-full pt-6 border-t border-white/[0.08]">
              <p className="text-xs font-medium text-slate-400 mb-3.5">
                Core Technologies
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {CORE_STACK_BAR.map((tech) => (
                  <div
                    key={tech.name}
                    className="inline-flex items-center gap-2 pr-3 pl-1.5 py-1.5 rounded-lg bg-[#101424] border border-white/[0.07] text-xs font-medium text-slate-200"
                  >
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-md border font-mono text-[11px] font-semibold ${tech.accent}`}
                    >
                      {tech.short}
                    </span>
                    <span className="whitespace-nowrap">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Portrait & Floating Code Snippet Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] sm:max-w-[390px] pt-4 pb-8 sm:pb-10">
              {/* Dot Grid Texture */}
              <div
                aria-hidden="true"
                className="hero-dot-grid absolute top-0 right-0 w-28 h-28 opacity-50 pointer-events-none"
              />

              {/* Radial Violet Backdrop Aura matching Reference Image 1 */}
              <div
                aria-hidden="true"
                className="absolute top-6 left-1/2 -translate-x-1/2 w-[290px] h-[290px] sm:w-[320px] sm:h-[320px] rounded-full bg-gradient-to-br from-[#7C5CFF]/80 via-[#6366F1]/50 to-[#1E1B4B]/20 blur-[1px] opacity-85"
              />
              <div
                aria-hidden="true"
                className="absolute top-4 left-1/2 -translate-x-1/2 w-[310px] h-[310px] rounded-full bg-[#7C5CFF]/25 blur-3xl pointer-events-none"
              />

              {/* Portrait Container preserving natural 4:5 aspect ratio */}
              <div className="relative z-10 mx-auto w-[280px] sm:w-[310px] aspect-[4/5] rounded-2xl overflow-hidden border border-white/15 bg-[#101424] shadow-2xl shadow-black/70">
                {!imgError ? (
                  <img
                    src={PERSONAL_DETAILS.portraitPath}
                    alt="Professional portrait of Inthusha Raveendran"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#13182B] to-[#0B0D18] text-slate-300 p-6 text-center">
                    <User className="w-12 h-12 text-[#8B5CF6] mb-3" aria-hidden="true" />
                    <span className="font-semibold text-white">
                      {PERSONAL_DETAILS.fullName}
                    </span>
                    <span className="text-xs text-slate-400 mt-1">
                      {PERSONAL_DETAILS.role}
                    </span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080A14]/70 via-transparent to-transparent"
                />
              </div>

              {/* Floating Code Card matching Reference Image 1 */}
              <div className="relative sm:absolute z-20 mt-4 sm:mt-0 sm:right-0 sm:bottom-0 w-full sm:w-[275px] rounded-xl bg-[#0D1120]/95 backdrop-blur-md border border-white/12 p-4 shadow-2xl shadow-black/80">
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/[0.08]">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
                    <Terminal className="w-3.5 h-3.5 text-[#A78BFA]" aria-hidden="true" />
                    <span>engineer.ts</span>
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">
                    TS · UTF-8
                  </span>
                </div>
                <pre className="font-mono text-[11px] leading-[1.6] text-slate-300 overflow-x-auto">
                  <code>
                    <span className="text-[#A78BFA]">const</span>{' '}
                    <span className="text-sky-300">engineer</span> = {'{\n'}
                    {'  '}name:{' '}
                    <span className="text-amber-300">&quot;Inthusha&quot;</span>,
                    {'\n'}
                    {'  '}year:{' '}
                    <span className="text-emerald-300">&quot;3rd Year CS&quot;</span>,
                    {'\n'}
                    {'  '}stack: [
                    <span className="text-amber-300">&quot;Java 17&quot;</span>,{' '}
                    <span className="text-amber-300">&quot;React&quot;</span>,
                    {'\n'}
                    {'    '}
                    <span className="text-amber-300">&quot;Node&quot;</span>,{' '}
                    <span className="text-amber-300">&quot;GenAI&quot;</span>],
                    {'\n'}
                    {'  '}seeking:{' '}
                    <span className="text-emerald-300">&quot;SWE Intern&quot;</span>
                    {'\n'}
                    {'}'};
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
