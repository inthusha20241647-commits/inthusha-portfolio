import React from 'react';
import { Github, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="py-16 sm:py-20 lg:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12 reveal-section">
          <p className="text-sm font-medium text-[#A78BFA] mb-2">
            Featured Projects
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance mb-3">
            Engineering work built for production reliability
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Selected full-stack and enterprise backend systems prioritizing concurrency safety, role-based access control, and automated testing.
          </p>
        </div>

        {/* Project Cards Stack */}
        <div className="space-y-8">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="reveal-section group rounded-2xl bg-[#101424] border border-white/[0.08] hover:border-[#7C5CFF]/40 transition-colors duration-200 p-5 sm:p-7 lg:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
                {/* Architectural Visual Preview */}
                <div className="lg:col-span-5">
                  <ProjectVisual projectId={project.id} index={project.index} />
                </div>

                {/* Project Details & Engineering Highlights */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    {/* Unboxed Metadata Line */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2.5">
                      <span className="font-mono font-semibold text-[#A78BFA] tabular-nums">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.projectType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.date}</span>
                    </div>

                    <h3 className="text-2xl sm:text-[1.65rem] font-bold tracking-tight text-white mb-1">
                      {project.name}
                    </h3>
                    <p className="text-sm font-medium text-slate-300 mb-3">
                      {project.subtitle}
                    </p>
                    <p className="text-sm sm:text-[15px] text-slate-400 leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* Engineering Highlights */}
                    <div className="mb-6">
                      <h4 className="text-xs font-semibold text-slate-200 tracking-wide mb-3">
                        Key Engineering Highlights
                      </h4>
                      <ul className="space-y-2.5">
                        {project.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Tech Stack & GitHub CTA */}
                  <div className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-[#0A0D1A] border border-white/[0.08] text-xs font-medium text-slate-300 whitespace-nowrap"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#7C5CFF]/15 hover:bg-[#7C5CFF] border border-[#7C5CFF]/35 hover:border-[#7C5CFF] text-[#C4B5FD] hover:text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      <span>View on GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
