import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { PROFILE_INFO } from '@/data/portfolioData';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.email);
      setCopied(true);
      toast.success(`Copied ${PROFILE_INFO.email}`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Unable to copy automatically. Please use the email link.');
    }
  };

  return (
    <section
      id="contact"
      className="py-24 lg:py-28 bg-[#F8FAFC] dark:bg-[#080B12] border-t border-slate-200 dark:border-[#253044] relative overflow-hidden"
    >
      {/* Subtle radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[36rem] h-[18rem] rounded-full bg-indigo-500/10 dark:bg-[#818CF8]/[0.07] blur-[110px]"
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="surface-card p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Primary Pitch & Email Actions (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-indigo-600 dark:text-[#818CF8]">
                  06 · Contact
                </p>
                <h2 className="section-heading font-display font-bold text-slate-900 dark:text-[#F8FAFC]">
                  Let&apos;s work together.
                </h2>
              </div>

              <p className="text-[15px] sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed max-w-2xl">
                I&apos;m currently exploring entry-level opportunities in software development,
                technical support, IT service management and related technology roles. I&apos;m open
                to discussing opportunities where I can apply my skills, continue learning and
                contribute to meaningful projects.
              </p>

              {/* Email & Copy */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${PROFILE_INFO.email}`}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 dark:bg-[#818CF8] dark:hover:bg-indigo-400 text-white dark:text-[#080B12] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{PROFILE_INFO.email}</span>
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] rounded-xl text-xs font-semibold border border-slate-300 dark:border-[#253044] bg-white dark:bg-[#0D111B] text-slate-800 dark:text-[#F8FAFC] hover:border-indigo-500 dark:hover:border-[#818CF8] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600 dark:text-[#4ADE80]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: Links, Resume & Availability (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl border border-slate-200 dark:border-[#253044] bg-slate-50 dark:bg-[#0D111B] p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-indigo-600 dark:text-[#38BDF8] mt-0.5 shrink-0" />
                  <div className="text-xs space-y-0.5">
                    <div className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {PROFILE_INFO.location}
                    </div>
                    <div className="text-slate-600 dark:text-[#94A3B8]">
                      {PROFILE_INFO.relocation}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-[#253044] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={PROFILE_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-3.5 py-2.5 min-h-[42px] rounded-xl border border-slate-200 dark:border-[#253044] bg-white dark:bg-[#111827] text-xs font-medium text-slate-800 dark:text-[#F8FAFC] hover:border-indigo-500 dark:hover:border-[#818CF8] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Linkedin className="w-4 h-4 text-indigo-600 dark:text-[#818CF8]" />
                      LinkedIn
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </a>

                  <a
                    href={PROFILE_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-3.5 py-2.5 min-h-[42px] rounded-xl border border-slate-200 dark:border-[#253044] bg-white dark:bg-[#111827] text-xs font-medium text-slate-800 dark:text-[#F8FAFC] hover:border-indigo-500 dark:hover:border-[#818CF8] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="w-4 h-4 text-indigo-600 dark:text-[#818CF8]" />
                      GitHub
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                </div>

                <a
                  href={PROFILE_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-slate-300 dark:border-[#253044] bg-white dark:bg-[#111827] hover:border-indigo-500 dark:hover:border-[#818CF8] text-xs font-semibold text-slate-900 dark:text-[#F8FAFC] transition-colors"
                >
                  <Download className="w-4 h-4 text-indigo-600 dark:text-[#38BDF8]" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
