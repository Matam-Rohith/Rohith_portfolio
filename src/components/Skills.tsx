import {
  BrainCircuit,
  Code2,
  Database,
  Headphones,
  Layout,
  Network,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES, type PortfolioRole } from '@/data/portfolioData';

const categoryIcons: Record<string, LucideIcon> = {
  'programming-languages': Code2,
  'frontend-development': Layout,
  'backend-databases': Database,
  'it-support-itsm': Headphones,
  'networking-security': Network,
  'ai-data-tools': BrainCircuit,
};

interface SkillsProps {
  selectedRole: PortfolioRole;
}

const Skills = ({ selectedRole }: SkillsProps) => {
  return (
    <section
      id="skills"
      className="py-20 lg:py-24 bg-[#F1F5F9] dark:bg-[#0D111B] border-t border-slate-200 dark:border-[#253044]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Section Heading */}
        <div className="max-w-2xl mb-10 space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-indigo-600 dark:text-[#818CF8]">
            03 · Capabilities
          </p>
          <h2 className="section-heading font-display font-bold text-slate-900 dark:text-[#F8FAFC]">
            Technical Skills
          </h2>
          <p className="text-[15px] text-slate-600 dark:text-[#94A3B8]">
            Languages, tools, and systems I work with across software projects, ITSM labs, and
            internships.
          </p>
        </div>

        {/* Simple, Natural 6-Group Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = categoryIcons[category.id] || Code2;
            const isRoleHighlighted =
              selectedRole !== 'all' && category.relatedRoles.includes(selectedRole);

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.3,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`surface-card p-5 sm:p-6 transition-opacity duration-200 ${
                  isRoleHighlighted
                    ? 'border-indigo-500/50 dark:border-[#818CF8]/50'
                    : selectedRole !== 'all'
                    ? 'opacity-70'
                    : ''
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-[#172033] border border-slate-200 dark:border-[#253044] flex items-center justify-center text-indigo-600 dark:text-[#818CF8] shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-display font-semibold text-slate-900 dark:text-[#F8FAFC]">
                    {category.name}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100/90 dark:bg-[#0D111B] text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-[#253044]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
