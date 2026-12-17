import React from 'react';
import { GraduationCap, BookOpen, Calendar, MapPin } from 'lucide-react';
import { PERSONAL_DETAILS, EDUCATION_DETAILS } from '../data/portfolioData';

export const AboutEducationSection: React.FC = () => {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: About Me */}
          <div className="lg:col-span-6 reveal-section">
            <p className="text-sm font-medium text-[#A78BFA] mb-2">About Me</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance mb-5">
              Bridging structured backend systems and AI-ready web apps
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
              {PERSONAL_DETAILS.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Factual Snapshot Grid */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/[0.08]">
              <div className="rounded-xl bg-[#101424] border border-white/[0.08] p-4">
                <p className="text-lg sm:text-xl font-bold text-white tabular-nums">
                  3rd Year
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  BSc (Hons) Computer Science
                </p>
              </div>
              <div className="rounded-xl bg-[#101424] border border-white/[0.08] p-4">
                <p className="text-lg sm:text-xl font-bold text-white">
                  SWE / Full-Stack
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Seeking Internship Role
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Education */}
          <div id="education" className="lg:col-span-6 reveal-section scroll-mt-24">
            <div className="rounded-2xl bg-[#101424] border border-white/[0.08] p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-white/[0.08]">
                <div>
                  <p className="text-sm font-medium text-[#A78BFA] mb-1.5">
                    Education
                  </p>
                  <h3 className="text-2xl font-bold tracking-tight text-white">
                    {EDUCATION_DETAILS.degree}
                  </h3>
                </div>
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#7C5CFF]/15 border border-[#7C5CFF]/30 text-[#A78BFA] shrink-0">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>

              <div className="space-y-3 mb-7">
                <p className="text-base font-semibold text-slate-100">
                  {EDUCATION_DETAILS.institution}
                </p>
                <p className="text-sm text-slate-300">
                  {EDUCATION_DETAILS.affiliation}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400 pt-1">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Calendar className="w-3.5 h-3.5 text-[#8B5CF6]" aria-hidden="true" />
                    <span>{EDUCATION_DETAILS.timeline}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#8B5CF6]" aria-hidden="true" />
                    <span>{PERSONAL_DETAILS.location}</span>
                  </span>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-200 mb-3.5">
                  <BookOpen className="w-4 h-4 text-[#A78BFA]" aria-hidden="true" />
                  <span>Relevant Coursework</span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {EDUCATION_DETAILS.coursework.map((course) => (
                    <li
                      key={course}
                      className="rounded-lg bg-[#0A0D1A] border border-white/[0.07] px-3.5 py-2.5 text-xs sm:text-[13px] font-medium text-slate-200"
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
