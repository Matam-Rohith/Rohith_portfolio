import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Internships from '@/components/Internships';
import Skills from '@/components/Skills';
import About from '@/components/About';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { ROLE_FILTERS, type PortfolioRole } from '@/data/portfolioData';

const validRoles = new Set<PortfolioRole>(ROLE_FILTERS.map((r) => r.id));

const Index = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedRole: PortfolioRole = useMemo(() => {
    const param = searchParams.get('role') as PortfolioRole | null;
    return param && validRoles.has(param) ? param : 'all';
  }, [searchParams]);

  const handleRoleChange = (role: PortfolioRole) => {
    const next = new URLSearchParams(searchParams);
    if (role === 'all') {
      next.delete('role');
    } else {
      next.set('role', role);
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B12] text-slate-900 dark:text-[#F8FAFC] transition-colors duration-200 antialiased">
      <Header />
      <Navigation />

      <main>
        <Hero />
        <Projects selectedRole={selectedRole} onRoleChange={handleRoleChange} />
        <Internships />
        <Skills selectedRole={selectedRole} />
        <About />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
