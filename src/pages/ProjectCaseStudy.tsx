import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '@/data/portfolioData';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BrowserFrame from '@/components/BrowserFrame';

const CaseStudyBlock = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="space-y-2.5">
    <h2 className="text-base font-display font-bold text-slate-900 dark:text-[#F8FAFC]">
      {title}
    </h2>
    <div className="text-sm leading-[1.7] text-slate-600 dark:text-[#94A3B8]">{children}</div>
  </section>
);

const ProjectCaseStudy = () => {
  const { id } = useParams<{ id: string }>();
  const project = PROJECTS.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#080B12] text-slate-900 dark:text-[#F8FAFC]">
        <Header />
        <main className="flex-1 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24 w-full">
          <div className="surface-card p-8 max-w-xl space-y-4">
            <h1 className="text-2xl font-display font-bold">Case study not found</h1>
            <p className="text-sm text-slate-600 dark:text-[#94A3B8]">
              The requested project case study could not be located.
            </p>
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 dark:bg-[#818CF8] text-white dark:text-[#080B12] text-xs font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Projects</span>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const { caseStudy } = project;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#080B12] text-slate-900 dark:text-[#F8FAFC]">
      <Header />

      <main className="flex-1 pt-28 sm:pt-32 pb-24">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Back link */}
          <div>
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Projects</span>
            </Link>
          </div>

          {/* Case Study Header */}
          <header className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-indigo-600 dark:text-[#818CF8]">
              <span>{project.category}</span>
              <span className="text-slate-300 dark:text-[#253044]" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-500 dark:text-[#94A3B8]">{project.tagline}</span>
            </div>

            <h1 className="section-heading font-display font-bold text-slate-900 dark:text-[#F8FAFC]">
              {project.title}
            </h1>

            <p className="text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed max-w-3xl">
              {project.oneLineDescription}
            </p>

            {/* Technology stack line */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-500 dark:text-[#94A3B8]">
              {project.technologies.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-3">
                  {idx > 0 && (
                    <span className="text-slate-300 dark:text-[#253044]" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <span>{tech}</span>
                </span>
              ))}
            </div>

            {/* Repository & Deployment Links */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 dark:bg-[#818CF8] dark:hover:bg-indigo-400 text-white dark:text-[#080B12] transition-colors"
                >
                  <span>Open Live Deployment</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl text-xs font-semibold border border-slate-300 dark:border-[#253044] bg-white dark:bg-[#111827] text-slate-800 dark:text-[#F8FAFC] hover:border-indigo-500 dark:hover:border-[#818CF8] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>View GitHub Repository</span>
                </a>
              )}
            </div>
          </header>

          {/* Screenshot / Preview */}
          <BrowserFrame project={project} priority />

          {/* Detailed Engineering Case Study Grid */}
          <div className="surface-card p-6 sm:p-8 lg:p-10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <CaseStudyBlock title="Project Overview">
                <p>{caseStudy.overview}</p>
              </CaseStudyBlock>

              <CaseStudyBlock title="Problem Statement">
                <p>{caseStudy.problemStatement}</p>
              </CaseStudyBlock>

              <CaseStudyBlock title="Project Objective">
                <p>{caseStudy.objective}</p>
              </CaseStudyBlock>

              <CaseStudyBlock title="My Contribution">
                <p>{caseStudy.contribution}</p>
              </CaseStudyBlock>
            </div>

            <div className="border-t border-slate-200 dark:border-[#253044] pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <CaseStudyBlock title="Main Features">
                <ul className="space-y-2">
                  {caseStudy.mainFeatures.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-[#818CF8] shrink-0"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </CaseStudyBlock>

              <div className="space-y-6">
                <CaseStudyBlock title="System Architecture">
                  <p>{caseStudy.systemArchitecture}</p>
                </CaseStudyBlock>

                {caseStudy.databaseDesign && (
                  <CaseStudyBlock title="Database Design">
                    <p>{caseStudy.databaseDesign}</p>
                  </CaseStudyBlock>
                )}
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-[#253044] pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <CaseStudyBlock title="Implementation Decisions">
                <ul className="space-y-2">
                  {caseStudy.implementationDecisions.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-[#38BDF8] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CaseStudyBlock>

              <CaseStudyBlock title="Technical Challenges">
                <ul className="space-y-2">
                  {caseStudy.technicalChallenges.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-[#818CF8] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CaseStudyBlock>

              <CaseStudyBlock title="Testing &amp; Validation">
                <ul className="space-y-2">
                  {caseStudy.testingAndValidation.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-[#4ADE80] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CaseStudyBlock>

              <div className="space-y-6">
                <CaseStudyBlock title="Known Limitations">
                  <ul className="space-y-2">
                    {caseStudy.knownLimitations.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CaseStudyBlock>

                <CaseStudyBlock title="Future Improvements">
                  <ul className="space-y-2">
                    {caseStudy.futureImprovements.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-[#818CF8] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CaseStudyBlock>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectCaseStudy;
