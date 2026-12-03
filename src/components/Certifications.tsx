import { useEffect, useMemo, useState } from 'react';
import { Award, Cloud, Cpu, Database, ExternalLink, Layers, Network, Search, ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CERTIFICATIONS, type CertificationItem } from '@/data/portfolioData';

const issuerIcon = (issuer: string) => {
  const lower = issuer.toLowerCase();
  if (lower.includes('aws')) return Cloud;
  if (lower.includes('cisco')) return Network;
  if (lower.includes('microsoft')) return Layers;
  if (lower.includes('ibm')) return Cpu;
  if (lower.includes('mongodb')) return Database;
  return Award;
};

const categories = [
  'All',
  'Cloud',
  'Networking & Security',
  'Data & AI',
  'Software Dev',
  'Operating Systems',
  'Management',
] as const;

const CredentialCard = ({ cert }: { cert: CertificationItem }) => {
  const Icon = issuerIcon(cert.issuer);
  return (
    <article className="surface-card surface-card-interactive p-5 flex flex-col justify-between min-w-0">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-[#172033] border border-slate-200 dark:border-[#253044] flex items-center justify-center text-indigo-600 dark:text-[#818CF8] shrink-0">
            <Icon className="w-4 h-4" />
          </div>
          <span className="text-[11px] font-mono text-slate-500 dark:text-[#94A3B8] text-right">
            {cert.credentialType}
          </span>
        </div>

        <h3 className="text-sm font-display font-bold text-slate-900 dark:text-[#F8FAFC] leading-snug">
          {cert.title}
        </h3>

        <div className="flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-[#94A3B8]">
          <span className="font-medium truncate">{cert.issuer}</span>
          <span className="font-mono text-[11px] shrink-0 tabular-nums">{cert.date}</span>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-[#253044]/80">
        <a
          href={cert.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-between w-full text-xs font-semibold text-indigo-600 dark:text-[#818CF8] hover:underline"
        >
          <span>Verify Credential</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>
    </article>
  );
};

const Certifications = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredCerts = useMemo(
    () => CERTIFICATIONS.filter((c) => c.featured).slice(0, 8),
    []
  );

  const filteredAllCerts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CERTIFICATIONS.filter((c) => {
      const catMatch = selectedCategory === 'All' || c.category === selectedCategory;
      const searchMatch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.credentialType.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    if (!isModalOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isModalOpen]);

  return (
    <section
      id="certifications"
      className="py-24 lg:py-28 bg-[#F1F5F9] dark:bg-[#0D111B] border-t border-slate-200 dark:border-[#253044]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-indigo-600 dark:text-[#818CF8]">
              05 · Credentials
            </p>
            <h2 className="section-heading font-display font-bold text-slate-900 dark:text-[#F8FAFC]">
              Verified Credentials &amp; Coursework
            </h2>
            <p className="text-[15px] text-slate-600 dark:text-[#94A3B8]">
              Selected digital badges, course certificates, and specializations from AWS Academy,
              Cisco Networking Academy, Microsoft, IBM, and Coursera.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold border border-slate-300 dark:border-[#253044] bg-white dark:bg-[#111827] text-slate-900 dark:text-[#F8FAFC] hover:border-indigo-500 dark:hover:border-[#818CF8] transition-colors whitespace-nowrap shrink-0"
          >
            <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-[#818CF8]" />
            <span>View All Credentials ({CERTIFICATIONS.length})</span>
          </button>
        </div>

        {/* Compact Featured Gallery (8 credentials) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredCerts.map((cert) => (
            <CredentialCard key={cert.id} cert={cert} />
          ))}
        </div>
      </div>

      {/* View All Credentials Dialog */}
      <AnimatePresence>
        {isModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="All verified credentials"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-5xl max-h-[88vh] flex flex-col rounded-2xl border border-slate-200 dark:border-[#253044] bg-white dark:bg-[#0D111B] shadow-2xl overflow-hidden"
            >
              {/* Dialog Header */}
              <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-slate-200 dark:border-[#253044]">
                <div>
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-[#F8FAFC]">
                    All Verified Credentials ({CERTIFICATIONS.length})
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-[#94A3B8] mt-1">
                    Each entry links directly to its Credly, Coursera, or edX verification record.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close credentials modal"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-[#253044] text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Filter & Search Toolbar */}
              <div className="p-4 sm:px-6 border-b border-slate-200 dark:border-[#253044] space-y-3 bg-slate-50/70 dark:bg-[#111827]/60">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-sm">
                    <Search
                      className="w-4 h-4 text-slate-400 dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      aria-label="Search credentials"
                      placeholder="Search by title, issuer, or type..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white dark:bg-[#080B12] border border-slate-200 dark:border-[#253044] text-slate-900 dark:text-[#F8FAFC] focus:outline-none focus:border-indigo-500 dark:focus:border-[#818CF8]"
                    />
                  </div>
                  <div className="text-xs font-mono text-slate-500 dark:text-[#94A3B8] tabular-nums">
                    Showing {filteredAllCerts.length} of {CERTIFICATIONS.length}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {categories.map((cat) => {
                    const count =
                      cat === 'All'
                        ? CERTIFICATIONS.length
                        : CERTIFICATIONS.filter((c) => c.category === cat).length;
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-indigo-600 dark:bg-[#818CF8] text-white dark:text-[#080B12] font-semibold'
                            : 'bg-white dark:bg-[#080B12] border border-slate-200 dark:border-[#253044] text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC]'
                        }`}
                      >
                        {cat} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scrollable Grid */}
              <div className="p-5 sm:p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredAllCerts.map((cert) => (
                  <CredentialCard key={cert.id} cert={cert} />
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
