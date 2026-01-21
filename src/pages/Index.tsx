import RainEffect from '../components/RainEffect';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

const Index = () => {
  const { section } = useParams<{ section: string }>();

  useEffect(() => {
    const hash = section ? `#${section}` : '#inicio';
    
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [section]);

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Rain Background Effect */}
      <RainEffect />
      
      {/* Scanlines overlay */}
      <div className="fixed inset-0 pointer-events-none scanlines z-0" />
      
      {/* Header */}
      <Header />
      
      {/* Main Content */}
      <main className="relative z-10 pt-16">
        <Hero id="inicio" />
        <About id="sobre" />
        <Projects id="trabalhos" />
        <Contact id="contato" />
      </main>
    </div>
  );
};

export default Index;
