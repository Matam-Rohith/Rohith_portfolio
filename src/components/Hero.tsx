import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE_INFO } from '@/data/portfolioData';

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-36 pb-20 lg:pb-28 overflow-hidden bg-[#F8FAFC] dark:bg-[#080B12]"
    >
      {/* Subtle technical grid & restrained radial indigo spotlight */}
      <div className="absolute inset-0 tech-grid-bg pointer-events-none" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[38rem] h-[28rem] rounded-full bg-indigo-500/10 dark:bg-[#818CF8]/[0.09] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 w-[28rem] h-[22rem] rounded-full bg-sky-500/10 dark:bg-[#38BDF8]/[0.06] blur-[100px]"
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Asymmetric Editorial Pitch (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 min-w-0"
          >
            {/* Availability + Eyebrow */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-emerald-700 dark:text-[#4ADE80]">
                <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-[#4ADE80]" aria-hidden="true" />
                {PROFILE_INFO.availability}
              </span>
              <span className="text-slate-300 dark:text-[#253044]" aria-hidden="true">
                /
              </span>
              <span className="font-mono uppercase tracking-[0.08em] text-slate-600 dark:text-[#94A3B8]">
                {PROFILE_INFO.eyebrow}
              </span>
            </div>

            {/* Introduction & Display Headline */}
            <div className="space-y-3">
              <p className="text-base sm:text-lg font-medium text-indigo-600 dark:text-[#818CF8]">
                Hi, I&apos;m {PROFILE_INFO.name}.
              </p>
              <h1 className="hero-headline">
                <span className="block text-slate-900 dark:text-[#F8FAFC]">
                  Building Technology.
                </span>
                <span className="block text-indigo-600 dark:text-[#818CF8]">
                  Solving Real Problems.
                </span>
              </h1>
            </div>

            {/* Bio */}
            <p className="text-[15px] sm:text-[17px] leading-[1.68] text-slate-600 dark:text-[#94A3B8] max-w-2xl">
              Computer Science graduate with hands-on experience in software development, IT service
              management, technical troubleshooting and applied AI. Driven by curiosity and a
              passion for solving practical problems through technology.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 dark:bg-[#818CF8] dark:hover:bg-indigo-400 text-white dark:text-[#080B12] transition-colors duration-150 whitespace-nowrap"
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <a
                href={PROFILE_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold rounded-xl border border-slate-300 dark:border-[#253044] bg-white dark:bg-[#111827] hover:border-slate-400 dark:hover:border-[#3B4C6B] text-slate-900 dark:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap"
              >
                <span>Download Resume</span>
                <ArrowUpRight className="w-4 h-4 text-indigo-600 dark:text-[#818CF8]" />
              </a>
            </div>

            {/* Social Links & Location Metadata */}
            <div className="pt-4 border-t border-slate-200/80 dark:border-[#253044]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 dark:border-[#253044] bg-white dark:bg-[#111827] text-xs font-medium text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] hover:border-slate-300 dark:hover:border-[#3B4C6B] transition-colors duration-150"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 dark:border-[#253044] bg-white dark:bg-[#111827] text-xs font-medium text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] hover:border-slate-300 dark:hover:border-[#3B4C6B] transition-colors duration-150"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${PROFILE_INFO.email}`}
                  aria-label="Send email to Matam Rohith"
                  className="inline-flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 dark:border-[#253044] bg-white dark:bg-[#111827] text-xs font-medium text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] hover:border-slate-300 dark:hover:border-[#3B4C6B] transition-colors duration-150"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </a>
              </div>

              <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-[#94A3B8]">
                <MapPin className="w-3.5 h-3.5 text-indigo-600 dark:text-[#38BDF8] shrink-0" />
                <span>{PROFILE_INFO.location} · Open to relocation</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Refined Editorial Portrait Frame (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
              {/* Subtle indigo ambient halo behind frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-indigo-500/15 via-sky-500/10 to-transparent blur-2xl pointer-events-none"
              />

              <div className="relative surface-card p-3 shadow-xl shadow-slate-950/5 dark:shadow-black/40">
                {/* Technical header strip above portrait */}
                <div className="flex items-center justify-between px-2 pb-2.5 text-[11px] font-mono text-slate-500 dark:text-[#94A3B8]">
                  <span>MATAM ROHITH</span>
                  <span>B.TECH CSE · 2026</span>
                </div>

                <div className="relative aspect-[4/5] rounded-[12px] overflow-hidden bg-slate-100 dark:bg-[#0D111B] border border-slate-200 dark:border-[#253044]">
                  <img
                    src={PROFILE_INFO.portraitUrl}
                    alt="Portrait of Matam Rohith"
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                    fetchPriority="high"
                  />
                  {/* Restrained scrim at bottom for contrast */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080B12]/90 via-[#080B12]/40 to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-white">
                    <div>
                      <p className="text-sm font-display font-semibold leading-tight text-white">
                        {PROFILE_INFO.name}
                      </p>
                      <p className="text-xs text-slate-300 mt-0.5">
                        SR University · Hyderabad
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-[#38BDF8]">
                      SDE · ITSM · AI
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
