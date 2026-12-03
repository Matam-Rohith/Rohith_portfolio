import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, ExternalLink, FileText, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  PROJECTS,
  ROLE_FILTERS,
  type PortfolioRole,
  type ProjectItem,
} from '@/data/portfolioData';
import BrowserFrame from './BrowserFrame';

interface ProjectsProps {
  selectedRole: PortfolioRole;
  onRoleChange: (role: PortfolioRole) => void;
}

const ProjectCard = ({
  project,
  index,
  priority = false,
}: {
  project: ProjectItem;
  index: number;
  priority?: boolean;
}) => (
  <motion.article
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{
      duration: 0.3,
      delay: (index % 3) * 0.05,
      ease: [0.16, 1, 0.3, 1],
    }}
    className="surface-card surface-card-interactive group p-4 sm:p-5 flex flex-col justify-between min-w-0"
  >
    <div className="space-y-3.5">
      <BrowserFrame project={project} priority={priority} />

      <div className="space-y-1.5">
        <div className="text-[11px] font-mono text-indigo-600 dark:text-[#38BDF8]">
          {project.category}
        </div>

        <h3 className="text-lg font-display font-bold text-slate-900 dark:text-[#F8FAFC] leading-snug">
          <Link
            to={`/projects/${project.id}`}
            className="hover:text-indigo-600 dark:hover:text-[#818CF8] transition-colors"
          >
            {project.title}
          </Link>
        </h3>

        <p className="text-xs sm:text-[13px] text-slate-600 dark:text-[#94A3B8] leading-relaxed line-clamp-2">
          {project.oneLineDescription}
        </p>
      </div>
    </div>

    <div className="mt-4 space-y-3.5">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-slate-500 dark:text-[#94A3B8]">
        {project.technologies.slice(0, 4).map((tech, idx) => (
          <span key={tech} className="inline-flex items-center gap-2">
            {idx > 0 && (
              <span className="text-slate-300 dark:text-[#253044]" aria-hidden="true">
                ·
              </span>
            )}
            <span>{tech}</span>
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-200/80 dark:border-[#253044]/80">
        <Link
          to={`/projects/${project.id}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 dark:bg-[#818CF8] dark:hover:bg-indigo-400 text-white dark:text-[#080B12] transition-colors whitespace-nowrap"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Case Study</span>
        </Link>

        {project.liveDemoUrl && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-medium border border-slate-200 dark:border-[#253044] bg-white dark:bg-[#0D111B] text-slate-800 dark:text-[#F8FAFC] hover:border-slate-300 dark:hover:border-[#3B4C6B] transition-colors whitespace-nowrap"
          >
            <span>Demo</span>
            <ExternalLink className="w-3 h-3 text-indigo-600 dark:text-[#38BDF8]" />
          </a>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-medium border border-slate-200 dark:border-[#253044] bg-white dark:bg-[#0D111B] text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] hover:border-slate-300 dark:hover:border-[#3B4C6B] transition-colors whitespace-nowrap"
          >
            <Github className="w-3 h-3" />
            <span>Code</span>
          </a>
        )}
      </div>
    </div>
  </motion.article>
);

const Projects = ({ selectedRole, onRoleChange }: ProjectsProps) => {
  const [showAllProjects, setShowAllProjects] = useState(false);

  const activeRoleMeta = useMemo(
    () => ROLE_FILTERS.find((r) => r.id === selectedRole) ?? ROLE_FILTERS[0],
    [selectedRole]
  );

  const { primaryProjects, extraProjects, matchingCount } = useMemo(() => {
    const defaultTopIds = [
      'serviceops-itil-platform',
      'homedesk-itsm-lab',
      'it-helpdesk-portal',
      'personal-budget-tracker',
      'ecommerce-sales-customer-analytics',
      'libra-library-system',
    ];

    if (selectedRole === 'all') {
      const top = defaultTopIds
        .map((id) => PROJECTS.find((p) => p.id === id)!)
        .filter(Boolean);
      const rest = PROJECTS.filter((p) => !defaultTopIds.includes(p.id));
      return {
        primaryProjects: top,
        extraProjects: rest,
        matchingCount: PROJECTS.length,
      };
    }

    const matching = PROJECTS.filter((p) => p.roles.includes(selectedRole));
    const nonMatching = PROJECTS.filter((p) => !p.roles.includes(selectedRole));

    const priorityOrder: Record<Exclude<PortfolioRole, 'all'>, string[]> = {
      'software-development': [
        'serviceops-itil-platform',
        'it-helpdesk-portal',
        'personal-budget-tracker',
        'libra-library-system',
        'requirements-management-portal',
        'notes-app',
      ],
      'it-support': [
        'homedesk-itsm-lab',
        'serviceops-itil-platform',
        'it-helpdesk-portal',
        'logsentinel-soc-analyzer',
        'smart-parking-iot',
      ],
      'qa-testing': [
        'serviceops-itil-platform',
        'homedesk-itsm-lab',
        'it-helpdesk-portal',
        'libra-library-system',
        'requirements-management-portal',
        'logsentinel-soc-analyzer',
      ],
      'ai-data': [
        'ecommerce-sales-customer-analytics',
        'sms-spam-detection',
        'gesture-vision',
        'icc-t20-analytics',
      ],
    };

    const preferredIds = priorityOrder[selectedRole];
    const sortedMatching = [...matching].sort((a, b) => {
      const ia = preferredIds.indexOf(a.id);
      const ib = preferredIds.indexOf(b.id);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });

    const combined = [...sortedMatching, ...nonMatching];
    return {
      primaryProjects: combined.slice(0, 6),
      extraProjects: combined.slice(6),
      matchingCount: matching.length,
    };
  }, [selectedRole]);

  return (
    <section
      id="projects"
      className="py-20 lg:py-24 bg-[#F1F5F9] dark:bg-[#0D111B] border-t border-slate-200 dark:border-[#253044]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-indigo-600 dark:text-[#818CF8]">
              01 · Selected Work
            </p>
            <h2 className="section-heading font-display font-bold text-slate-900 dark:text-[#F8FAFC]">
              Projects
            </h2>
            <p className="text-[15px] text-slate-600 dark:text-[#94A3B8]">
              Practical web applications, ITSM labs, and analytics tools with source code and case
              studies.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-500 dark:text-[#94A3B8] tabular-nums">
            {matchingCount}{' '}
            {selectedRole === 'all'
              ? 'projects'
              : `matching ${activeRoleMeta.shortLabel}`}
          </div>
        </div>

        {/* Role-Based Filter Bar */}
        <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-[#253044] bg-white dark:bg-[#111827] px-4 py-3.5">
          <span className="text-xs font-semibold text-slate-700 dark:text-[#F8FAFC]">
            Explore My Work By Role
          </span>

          <div
            role="tablist"
            aria-label="Explore projects by role"
            className="flex flex-wrap items-center gap-1.5"
          >
            {ROLE_FILTERS.map((role) => {
              const isActive = selectedRole === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onRoleChange(role.id)}
                  className={`px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap ${
                    isActive
                      ? 'bg-indigo-600 dark:bg-[#818CF8] text-white dark:text-[#080B12] font-semibold'
                      : 'bg-slate-100 dark:bg-[#0D111B] text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] border border-slate-200 dark:border-[#253044]'
                  }`}
                >
                  {role.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Medium-Sized 3-Column Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {primaryProjects.map((project, index) => (
            <ProjectCard
              key={`${project.id}-${selectedRole}`}
              project={project}
              index={index}
              priority={index < 3}
            />
          ))}
        </div>

        {/* Expandable Archive */}
        {extraProjects.length > 0 && (
          <div className="mt-8">
            <div className="flex items-center justify-between border-t border-slate-200 dark:border-[#253044] pt-6">
              <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
                Showing {primaryProjects.length} featured projects · {extraProjects.length} more in
                archive
              </p>

              <button
                type="button"
                onClick={() => setShowAllProjects((prev) => !prev)}
                aria-expanded={showAllProjects}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-xl text-xs font-semibold border border-slate-300 dark:border-[#253044] bg-white dark:bg-[#111827] text-slate-900 dark:text-[#F8FAFC] hover:border-indigo-500 dark:hover:border-[#818CF8] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{showAllProjects ? 'Show Less' : 'View All Projects'}</span>
                {showAllProjects ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>

            {showAllProjects && (
              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {extraProjects.map((project, index) => (
                  <ProjectCard
                    key={`${project.id}-extra-${selectedRole}`}
                    project={project}
                    index={index}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
