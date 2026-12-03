import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#080B12] text-slate-900 dark:text-[#F8FAFC]">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 pt-28 pb-20">
        <div className="surface-card p-8 sm:p-10 max-w-md w-full text-center space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-[#818CF8]">
            404
          </p>
          <h1 className="text-2xl font-display font-bold">Page not found</h1>
          <p className="text-sm text-slate-600 dark:text-[#94A3B8]">
            The page you requested does not exist or has moved.
          </p>
          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-indigo-600 dark:bg-[#818CF8] text-white dark:text-[#080B12]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return Home</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
