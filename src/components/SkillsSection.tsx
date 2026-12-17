import React, { useState } from 'react';
import {
  Code2,
  Layout,
  Server,
  Database,
  Bot,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  languages: <Code2 className="w-4 h-4 text-[#A78BFA]" aria-hidden="true" />,
  frontend: <Layout className="w-4 h-4 text-sky-400" aria-hidden="true" />,
  backend: <Server className="w-4 h-4 text-indigo-400" aria-hidden="true" />,
  databases: <Database className="w-4 h-4 text-emerald-400" aria-hidden="true" />,
  ai: <Bot className="w-4 h-4 text-violet-300" aria-hidden="true" />,
  devops: <Wrench className="w-4 h-4 text-amber-300" aria-hidden="true" />,
};

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Categories' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & APIs' },
  { id: 'databases', label: 'Databases' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'devops', label: 'Testing & DevOps' },
];

export const SkillsSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const visibleCategories =
    selectedFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedFilter);

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 lg:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 reveal-section">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#A78BFA] mb-2">
              Technical Skills
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance mb-3">
              Technologies across the full stack
            </h2>
            <p className="text-base text-slate-400 leading-relaxed">
              Structured backend services, modern reactive interfaces, cloud databases, and generative AI tooling.
            </p>
          </div>

          {/* Interactive Filter Control */}
          <div
            role="group"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#101424] border border-white/[0.08]"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = selectedFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedFilter(option.id)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-[#7C5CFF] text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.04]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categorized Skill Grid */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1
              ? 'md:grid-cols-1 max-w-2xl'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl bg-[#101424] border border-white/[0.08] hover:border-[#7C5CFF]/35 transition-colors duration-200 p-6 flex flex-col"
            >
              <div className="flex items-start justify-between gap-3 pb-4 mb-4 border-b border-white/[0.07]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0A0D1A] border border-white/[0.08] shrink-0">
                    {CATEGORY_ICONS[category.id]}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {category.summary}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                  {category.skills.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-[#0A0D1A] border border-white/[0.08] hover:border-[#7C5CFF]/40 text-xs sm:text-[13px] font-medium text-slate-200 transition-colors duration-150"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
