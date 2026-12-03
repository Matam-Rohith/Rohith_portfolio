import { GraduationCap, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { EDUCATION, PROFILE_INFO } from '@/data/portfolioData';

const About = () => {
  return (
    <section
      id="about"
      className="py-24 lg:py-28 bg-[#F8FAFC] dark:bg-[#080B12] border-t border-slate-200 dark:border-[#253044]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: About Me Editorial Narrative (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-indigo-600 dark:text-[#818CF8]">
                04 · About &amp; Education
              </p>
              <h2 className="section-heading font-display font-bold text-slate-900 dark:text-[#F8FAFC]">
                About Me
              </h2>
            </div>

            <div className="space-y-4 text-[15px] sm:text-base leading-[1.72] text-slate-700 dark:text-slate-300">
              <p>
                I&apos;m <strong className="font-semibold text-slate-900 dark:text-[#F8FAFC]">Matam Rohith</strong>, a
                Computer Science and Engineering graduate from SR University, Warangal. I completed
                my bachelor&apos;s degree in June 2026 and am currently based in Hyderabad, exploring
                opportunities in the technology industry.
              </p>
              <p>
                My interests include software development, IT support, networking, IT service
                management and artificial intelligence. I enjoy understanding how systems work,
                troubleshooting technical issues and building applications that solve practical
                problems.
              </p>
              <p>
                Through personal projects and internships, I have gained hands-on experience with
                web applications, REST APIs, databases, support ticketing systems and machine
                learning.
              </p>
              <p>
                I&apos;m looking for an entry-level opportunity where I can apply my technical
                knowledge, learn from experienced professionals and contribute to real-world
                projects.
              </p>
              <p className="text-slate-600 dark:text-[#94A3B8]">
                Outside technology, I enjoy listening to music, watching movies and spending time
                with friends and family.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Education & Location Card (5 cols) */}
          <motion.div
            id="qualifications"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="surface-card p-6 sm:p-7 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#172033] border border-slate-200 dark:border-[#253044] flex items-center justify-center text-indigo-600 dark:text-[#818CF8] shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-[#818CF8]">
                      Education
                    </div>
                    <div className="text-xs font-mono text-slate-500 dark:text-[#94A3B8] mt-0.5 tabular-nums">
                      {EDUCATION.period}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-mono font-semibold text-emerald-700 dark:text-[#4ADE80]">
                  Graduated: {EDUCATION.graduated}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-display font-bold text-slate-900 dark:text-[#F8FAFC] leading-snug">
                  {EDUCATION.degree}
                </h3>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {EDUCATION.institution}
                </p>
              </div>

              <div className="flex items-center justify-between py-3 px-4 rounded-xl bg-slate-50 dark:bg-[#0D111B] border border-slate-200 dark:border-[#253044] text-xs">
                <span className="text-slate-600 dark:text-[#94A3B8]">Cumulative GPA</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-[#F8FAFC] tabular-nums">
                  {EDUCATION.cgpa}
                </span>
              </div>

              <div className="space-y-2.5 pt-1">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
                  Relevant Coursework
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
                  {EDUCATION.coursework.map((course) => (
                    <li key={course} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-[#38BDF8] shrink-0"
                      />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="surface-card p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-indigo-600 dark:text-[#38BDF8] shrink-0" />
                <div className="text-xs">
                  <div className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                    {PROFILE_INFO.location}
                  </div>
                  <div className="text-slate-600 dark:text-[#94A3B8] mt-0.5">
                    {PROFILE_INFO.relocation}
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

export default About;
