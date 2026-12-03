import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const Navigation = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!showScrollTop) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-5 right-5 z-40 w-10 h-10 rounded-xl border border-slate-300 dark:border-[#253044] bg-white/90 dark:bg-[#111827]/90 backdrop-blur-md text-slate-700 dark:text-[#F8FAFC] hover:border-indigo-500 dark:hover:border-[#818CF8] inline-flex items-center justify-center shadow-md transition-colors duration-150"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
};

export default Navigation;
