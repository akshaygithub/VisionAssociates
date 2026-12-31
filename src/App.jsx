import { useCallback, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Projects from './components/Projects.jsx';
import InteriorShowcase from './components/InteriorShowcase.jsx';
import Enquiry from './components/Enquiry.jsx';
import Footer from './components/Footer.jsx';
import StickyEnquire from './components/StickyEnquire.jsx';

const EMPTY_FORM = { name: '', location: '', service: 'Construction', area: '', notes: '' };

export default function App() {
  // Enquiry form lives here so service cards and house details can pre-fill it.
  const [form, setForm] = useState(EMPTY_FORM);

  const scrollToEnquiry = () => {
    // wait a tick so any closing modal restores body scrolling first
    setTimeout(() => document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  const enquireService = useCallback((service) => {
    setForm((f) => ({ ...f, service }));
    scrollToEnquiry();
  }, []);

  const enquireSimilar = useCallback((project) => {
    setForm((f) => ({
      ...f,
      service: 'Construction',
      notes: `Interested in a build similar to ${project.title} (${project.area}).`,
    }));
    scrollToEnquiry();
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services onEnquire={enquireService} />
        <Projects onEnquireSimilar={enquireSimilar} />
        <InteriorShowcase onEnquire={enquireService} />
        <Enquiry form={form} setForm={setForm} />
      </main>
      <Footer />
      <StickyEnquire />
    </div>
  );
}
