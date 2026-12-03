import { useState } from 'react';
import { Monitor, ShieldAlert, FileCheck2, Hand } from 'lucide-react';
import type { ProjectItem } from '@/data/portfolioData';

interface BrowserFrameProps {
  project: ProjectItem;
  priority?: boolean;
  className?: string;
}

const HomeDeskLabPreview = () => (
  <div className="w-full h-full bg-[#080B12] text-[#F8FAFC] p-4 sm:p-5 flex flex-col justify-between gap-3 select-none">
    <div className="flex items-center justify-between border-b border-[#253044] pb-2.5">
      <div>
        <div className="text-xs font-display font-semibold text-[#F8FAFC]">
          HomeDesk ITSM Lab
        </div>
        <div className="text-[11px] font-mono text-[#94A3B8]">
          6 Service Queues · 26 Lab Tickets · Zammad / GLPI Workflow
        </div>
      </div>
      <span className="text-[11px] font-mono text-[#4ADE80]">ITIL v4 SLA</span>
    </div>

    <div className="grid grid-cols-3 gap-2 text-[11px]">
      {[
        { code: 'NET', label: 'Network & VPN', count: '5 tickets' },
        { code: 'IAM', label: 'Identity & Access', count: '4 tickets' },
        { code: 'LAB', label: 'Home Lab & Infra', count: '5 tickets' },
      ].map((q) => (
        <div
          key={q.code}
          className="rounded-lg bg-[#111827] border border-[#253044] p-2"
        >
          <div className="font-mono font-semibold text-[#818CF8]">{q.code}</div>
          <div className="text-[#F8FAFC] truncate mt-0.5">{q.label}</div>
          <div className="text-[10px] font-mono text-[#94A3B8] mt-0.5">{q.count}</div>
        </div>
      ))}
    </div>

    <div className="rounded-lg bg-[#111827] border border-[#253044] divide-y divide-[#253044] text-[11px]">
      <div className="flex items-center justify-between px-3 py-1.5">
        <span className="font-mono text-[#38BDF8]">INC-1012 · P1</span>
        <span className="text-[#94A3B8] truncate mx-2">ZFS NVMe degradation post-mortem</span>
        <span className="font-mono text-[#94A3B8]">4h SLA</span>
      </div>
      <div className="flex items-center justify-between px-3 py-1.5">
        <span className="font-mono text-[#818CF8]">APR-02 · IAM</span>
        <span className="text-[#94A3B8] truncate mx-2">Privileged access elevation gate</span>
        <span className="font-mono text-[#4ADE80]">Pending</span>
      </div>
    </div>
  </div>
);

const ArchitecturePreviewFallback = ({ project }: { project: ProjectItem }) => {
  const Icon =
    project.previewType === 'logsentinel-soc'
      ? ShieldAlert
      : project.previewType === 'requirements-portal'
      ? FileCheck2
      : project.previewType === 'gesture-vision'
      ? Hand
      : Monitor;

  return (
    <div className="w-full h-full bg-[#080B12] text-[#F8FAFC] p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-[#818CF8] uppercase tracking-wider">
          {project.category}
        </span>
        <Icon className="w-4 h-4 text-[#38BDF8]" />
      </div>
      <div className="space-y-2 my-auto py-4">
        <div className="text-sm sm:text-base font-display font-semibold text-[#F8FAFC]">
          {project.title}
        </div>
        <p className="text-xs text-[#94A3B8] line-clamp-2">{project.tagline}</p>
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-mono text-[#94A3B8] border-t border-[#253044] pt-2.5">
        {project.technologies.slice(0, 4).map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
    </div>
  );
};

const BrowserFrame = ({ project, priority = false, className = '' }: BrowserFrameProps) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`rounded-xl overflow-hidden border border-slate-200 dark:border-[#253044] bg-slate-100 dark:bg-[#0D111B] ${className}`}
    >
      {/* Minimal browser window bar */}
      <div className="flex items-center gap-3 px-3.5 py-2 border-b border-slate-200 dark:border-[#253044] bg-slate-50 dark:bg-[#111827]">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-[#253044]" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-[#253044]" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-[#253044]" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="mx-auto max-w-xs truncate rounded-md bg-white dark:bg-[#080B12] border border-slate-200/80 dark:border-[#253044] px-2.5 py-0.5 text-[11px] font-mono text-slate-500 dark:text-[#94A3B8] text-center">
            {project.displayUrl || project.id}
          </div>
        </div>
      </div>

      {/* Viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080B12]">
        {project.previewType === 'homedesk-lab' ? (
          <HomeDeskLabPreview />
        ) : project.image && !imgError ? (
          <img
            src={project.image}
            alt={`${project.title} application preview`}
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setImgError(true)}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <ArchitecturePreviewFallback project={project} />
        )}
      </div>
    </div>
  );
};

export default BrowserFrame;
