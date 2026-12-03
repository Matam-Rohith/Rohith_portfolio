import { Calendar, ExternalLink, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { EXPERIENCES } from '@/data/portfolioData';

const Internships = () => {
  return (
    <section
      id="internships"
      className="py-24 lg:py-28 bg-[#F8FAFC] dark:bg-[#080B12] border-t border-slate-200 dark:border-[#253044]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-14 space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-indigo-600 dark:text-[#818CF8]">
            02 · Experience
          </p>
          <h2 className="section-heading font-display font-bold text-slate-900 dark:text-[#F8FAFC]">
            Internships &amp; Training Programs
          </h2>
          <p className="text-[15px] text-slate-600 dark:text-[#94A3B8]">
            Practical industry exposure in generative AI alongside structured virtual training in
            machine learning and cloud fundamentals.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-8">
          {/* Subtle vertical connecting line */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-px bg-slate-200 dark:bg-[#253044]"
          />

          {EXPERIENCES.map((item, index) => {
            const isIndustry = item.programType === 'Industry Internship';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                {/* Timeline indicator node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 sm:-left-10 top-6 w-3.5 h-3.5 rounded-full border-2 bg-[#F8FAFC] dark:bg-[#080B12] ${
                    isIndustry
                      ? 'border-indigo-600 dark:border-[#818CF8]'
                      : 'border-slate-400 dark:border-[#3B4C6B]'
                  }`}
                />

                <div className="surface-card p-6 sm:p-7">
                  {/* Top Header */}
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-[#253044]/80">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                        <span
                          className={
                            isIndustry
                              ? 'text-indigo-600 dark:text-[#818CF8] font-semibold'
                              : 'text-sky-600 dark:text-[#38BDF8]'
                          }
                        >
                          {item.programType}
                        </span>
                        {item.affiliation && (
                          <>
                            <span className="text-slate-300 dark:text-[#253044]" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-slate-500 dark:text-[#94A3B8]">
                              {item.affiliation}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="text-xl font-display font-bold text-slate-900 dark:text-[#F8FAFC]">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-indigo-600 dark:text-[#818CF8]">
                        {item.organization}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-slate-500 dark:text-[#94A3B8] shrink-0">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  {/* Description & Responsibilities */}
                  <div className="pt-4 space-y-4">
                    <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                      {item.summary}
                    </p>

                    <ul className="space-y-2">
                      {item.responsibilities.map((resp, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-[#818CF8] shrink-0"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Footer: Technologies + Certificate link */}
                    <div className="pt-4 border-t border-slate-200/80 dark:border-[#253044]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-500 dark:text-[#94A3B8]">
                        {item.technologies.map((tech, idx) => (
                          <span key={tech} className="inline-flex items-center gap-2.5">
                            {idx > 0 && (
                              <span className="text-slate-300 dark:text-[#253044]" aria-hidden="true">
                                ·
                              </span>
                            )}
                            <span>{tech}</span>
                          </span>
                        ))}
                      </div>

                      {item.certificateUrl && (
                        <a
                          href={item.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-[#818CF8] hover:underline whitespace-nowrap shrink-0"
                        >
                          <span>Verify Certificate</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Internships;
