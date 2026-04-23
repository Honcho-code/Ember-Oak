import { useEffect } from 'react';
import { ToastProvider } from './hooks/useToast';
import { useScrollAnimation } from './hooks/useScrollAnimation';

import Navbar       from './components/Navbar';
import Hero         from './components/Hero';
import About        from './components/About';
import Menu         from './components/Menu';
import Experience   from './components/Experience';
import Gallery      from './components/Gallery';
import Testimonials from './components/Testimonials';
import Reservation  from './components/Reservation';
import Footer       from './components/Footer';
import ToastContainer from './components/Toast';
import ScrollToTop  from './components/ScrollToTop';

function AppContent() {
  useScrollAnimation();

  return (
    <div className="min-h-screen bg-ink text-cream overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Experience />
        <Gallery />
        <Testimonials />
        <Reservation />
      </main>
      <Footer />
      <ToastContainer />
      <ScrollToTop />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}
