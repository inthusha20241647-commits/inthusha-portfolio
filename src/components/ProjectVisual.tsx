import React from 'react';
import {
  ShieldCheck,
  Database,
  Server,
  FileSpreadsheet,
  Send,
  Lock,
  Cpu,
  GitBranch,
  Layers,
  BellRing,
  ArrowRight,
  ArrowDown,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  projectId: ProjectItem['id'];
  index: string;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({
  projectId,
  index,
}) => {
  if (projectId === 'theatrex') {
    return (
      <div className="relative h-full min-h-[280px] rounded-xl bg-[#090C18] border border-white/[0.08] p-5 flex flex-col justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#7C5CFF]/15 blur-2xl"
        />

        {/* Header Strip */}
        <div className="relative flex items-center justify-between gap-3 pb-3 border-b border-white/[0.07]">
          <span className="font-mono text-xs font-semibold text-[#A78BFA] tabular-nums">
            {index} / Architecture
          </span>
          <span className="font-mono text-[11px] text-slate-400">
            Three-Tier RBAC System
          </span>
        </div>

        {/* 3-Tier Diagram */}
        <div className="relative my-4 space-y-2.5">
          {/* Tier 1: Client */}
          <div className="rounded-lg bg-[#11162B] border border-white/[0.08] p-3">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                <Layers className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                <span>Client · React 19 + Vite</span>
              </span>
              <span className="font-mono text-[10px] text-sky-300">Vercel</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300 font-mono">
              <div className="rounded bg-[#0A0D1A] px-2 py-1 border border-white/[0.05] truncate">
                Axios Refresh Auth
              </div>
              <div className="rounded bg-[#0A0D1A] px-2 py-1 border border-white/[0.05] truncate">
                6 Role Dashboards
              </div>
            </div>
          </div>

          <div className="flex justify-center text-slate-500" aria-hidden="true">
            <ArrowDown className="w-3.5 h-3.5" />
          </div>

          {/* Tier 2: API */}
          <div className="rounded-lg bg-[#11162B] border border-[#7C5CFF]/25 p-3">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                <ShieldCheck className="w-3.5 h-3.5 text-[#A78BFA]" aria-hidden="true" />
                <span>API · Node.js + Express</span>
              </span>
              <span className="font-mono text-[10px] text-[#A78BFA]">Railway</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300 font-mono">
              <div className="rounded bg-[#0A0D1A] px-2 py-1 border border-white/[0.05] truncate">
                Stateless JWT + RBAC
              </div>
              <div className="rounded bg-[#0A0D1A] px-2 py-1 border border-white/[0.05] truncate inline-flex items-center gap-1">
                <BellRing className="w-3 h-3 text-amber-300 shrink-0" aria-hidden="true" />
                <span className="truncate">15m OR Alerts</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center text-slate-500" aria-hidden="true">
            <ArrowDown className="w-3.5 h-3.5" />
          </div>

          {/* Tier 3: Database & CI */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg bg-[#11162B] border border-white/[0.08] p-2.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white mb-0.5">
                <Database className="w-3.5 h-3.5 text-indigo-400" aria-hidden="true" />
                <span>PostgreSQL</span>
              </div>
              <p className="font-mono text-[10px] text-slate-400">Neon Cloud</p>
            </div>
            <div className="rounded-lg bg-[#11162B] border border-white/[0.08] p-2.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white mb-0.5">
                <GitBranch className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span>CI/CD Suite</span>
              </div>
              <p className="font-mono text-[10px] text-slate-400">Jest · Vitest</p>
            </div>
          </div>
        </div>

        {/* Bottom Caption */}
        <div className="pt-2.5 border-t border-white/[0.07] flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>Conflict-Free Theatre Allocation</span>
          <span className="text-slate-300">6 Roles</span>
        </div>
      </div>
    );
  }

  if (projectId === 'bulkmail') {
    return (
      <div className="relative h-full min-h-[280px] rounded-xl bg-[#090C18] border border-white/[0.08] p-5 flex flex-col justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-indigo-500/15 blur-2xl"
        />

        {/* Header Strip */}
        <div className="relative flex items-center justify-between gap-3 pb-3 border-b border-white/[0.07]">
          <span className="font-mono text-xs font-semibold text-[#A78BFA] tabular-nums">
            {index} / Data Flow
          </span>
          <span className="font-mono text-[11px] text-slate-400">
            Privacy-First Dispatch
          </span>
        </div>

        {/* Pipeline Diagram */}
        <div className="relative my-4 space-y-3">
          <div className="rounded-lg bg-[#11162B] border border-white/[0.08] p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span>1. Client Spreadsheet Parser</span>
              </span>
              <span className="font-mono text-[10px] text-emerald-300">SheetJS</span>
            </div>
            <p className="font-mono text-[11px] text-slate-300">
              .xlsx workbook &rarr; recipient array + live count preview
            </p>
          </div>

          <div className="rounded-lg bg-[#11162B] border border-[#7C5CFF]/25 p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                <Send className="w-3.5 h-3.5 text-[#A78BFA]" aria-hidden="true" />
                <span>2. Express API Endpoint</span>
              </span>
              <span className="font-mono text-[10px] text-[#A78BFA]">POST /sendmail</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
              <span className="rounded bg-[#0A0D1A] px-2 py-1 border border-white/[0.05]">
                Nodemailer SMTP
              </span>
              <ArrowRight className="w-3 h-3 text-slate-500 shrink-0" aria-hidden="true" />
              <span className="rounded bg-[#0A0D1A] px-2 py-1 border border-white/[0.05]">
                1:1 Isolated Send
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg bg-[#11162B] border border-white/[0.08] p-2.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white mb-0.5">
                <Database className="w-3.5 h-3.5 text-green-400" aria-hidden="true" />
                <span>MongoDB</span>
              </div>
              <p className="font-mono text-[10px] text-slate-400">
                Credential &amp; Log Store
              </p>
            </div>
            <div className="rounded-lg bg-[#11162B] border border-white/[0.08] p-2.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white mb-0.5">
                <Lock className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                <span>Zero CC Leak</span>
              </div>
              <p className="font-mono text-[10px] text-slate-400">
                Private Recipients
              </p>
            </div>
          </div>
        </div>

        <div className="pt-2.5 border-t border-white/[0.07] flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>Full MERN Automation Stack</span>
          <span className="text-slate-300">Live Feedback</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[280px] rounded-xl bg-[#090C18] border border-white/[0.08] p-5 flex flex-col justify-between overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-amber-500/10 blur-2xl"
      />

      {/* Header Strip */}
      <div className="relative flex items-center justify-between gap-3 pb-3 border-b border-white/[0.07]">
        <span className="font-mono text-xs font-semibold text-[#A78BFA] tabular-nums">
          {index} / Service Design
        </span>
        <span className="font-mono text-[11px] text-slate-400">
          Java 17 · JAX-RS
        </span>
      </div>

      {/* REST & Concurrency Diagram */}
      <div className="relative my-4 space-y-2.5">
        <div className="rounded-lg bg-[#11162B] border border-white/[0.08] p-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
              <Server className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              <span>Grizzly HTTP + Jersey 2.41</span>
            </span>
            <span className="font-mono text-[10px] text-amber-300">HATEOAS</span>
          </div>
          <div className="space-y-1 font-mono text-[11px] text-slate-300">
            <div className="flex items-center justify-between rounded bg-[#0A0D1A] px-2.5 py-1 border border-white/[0.05]">
              <span>GET /api/rooms/&#123;id&#125;/sensors</span>
              <span className="text-emerald-300">200 OK</span>
            </div>
            <div className="flex items-center justify-between rounded bg-[#0A0D1A] px-2.5 py-1 border border-white/[0.05]">
              <span>POST /sensors/&#123;id&#125;/readings</span>
              <span className="text-sky-300">201 Created</span>
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-[#11162B] border border-[#7C5CFF]/25 p-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-white mb-1.5">
            <Cpu className="w-3.5 h-3.5 text-[#A78BFA]" aria-hidden="true" />
            <span>Thread-Safe Concurrency Core</span>
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono text-[10px] text-slate-300">
            <div className="rounded bg-[#0A0D1A] px-2 py-1 border border-white/[0.05] truncate">
              ConcurrentHashMap
            </div>
            <div className="rounded bg-[#0A0D1A] px-2 py-1 border border-white/[0.05] truncate">
              CopyOnWriteArrayList
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-[#11162B] border border-white/[0.08] px-3 py-2 flex items-center justify-between font-mono text-[11px] text-slate-300">
          <span>Exception Mappers</span>
          <span className="text-rose-300">409 · 422 Safe JSON</span>
        </div>
      </div>

      <div className="pt-2.5 border-t border-white/[0.07] flex items-center justify-between font-mono text-[11px] text-slate-400">
        <span>Sub-Resource Locators &amp; Filters</span>
        <span className="text-slate-300">Maven</span>
      </div>
    </div>
  );
};
