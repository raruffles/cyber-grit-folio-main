import heroPortrait from '@/assets/hero-portrait1.png';
import ScrollIndicator from './ScrollIndicator';
import Barcode from './Barcode';
import { useState, useEffect } from 'react';

const Hero = () => {
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const scrollPercent = scrollTop / docHeight;
      const sectionIndex = Math.min(Math.floor(scrollPercent * 4), 3);
      setActiveSection(sectionIndex);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sections = [
    { label: "Início", href: "#inicio" },
    { label: "Sobre mim", href: "#sobre" },
    { label: "Trabalhos", href: "#trabalhos" },
    { label: "Contato", href: "#contato" }
  ];

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-8 left-8 z-10">
        <p className="font-display text-xs tracking-widest text-foreground uppercase">
          The Future Is Upon Us
        </p>
        <p className="text-sm text-muted-foreground max-w-xs mt-2 font-body">
          Design centrado no usuário. Experiências digitais que transformam negócios e conectam pessoas.
        </p>
      </div>

      <div className="absolute top-8 right-8 z-10 text-right">
        <p className="font-display text-xs tracking-widest text-foreground uppercase">
          Portfolio 2026
        </p>
        <p className="text-sm text-muted-foreground max-w-xs mt-2 font-body">
          UX/UI Designer com foco em impacto real e soluções que geram resultados mensuráveis.
        </p>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Typography */}
          <div className="space-y-4">
            <div className="relative">
              <h1 
                className="font-display text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-foreground glitch-text"
                data-text="Rodolfo"
              >
                Rodolfo
              </h1>
              <h1 className="font-display text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-outline">
                santos
              </h1>
            </div>
            
            <div className="flex items-center gap-4 mt-8">
              <div className="h-px bg-foreground flex-1 max-w-[100px]" />
              <span className="font-mono text-sm tracking-widest uppercase">
                UX/UI Designer
              </span>
            </div>

            <p className="text-lg text-muted-foreground max-w-md font-body leading-relaxed">
              Designer de Produto apaixonado por criar experiências que conectam pessoas e geram impacto. O design é a estratégia aplicada à empatia.
            </p>

            <div className="flex gap-4 pt-4">
              <a 
                href="#trabalhos" 
                className="cyber-border bg-foreground text-background px-8 py-3 font-display text-sm tracking-widest uppercase transition-all hover:bg-primary hover:text-primary-foreground"
              >
                Ver Projetos
              </a>
              <a 
                href="#contato" 
                className="cyber-border px-8 py-3 font-display text-sm tracking-widest uppercase transition-all hover:bg-foreground hover:text-background"
              >
                Contato
              </a>
            </div>
          </div>

          {/* Right Side - Portrait */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-primary" />
              <img 
                src={heroPortrait} 
                alt="Rodolfo Santos - UX/UI Designer" 
                className="relative z-10 w-full max-w-md grayscale hover:grayscale-0 transition-all duration-500"
              />
              {/* Corner decorations */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary translate-x-2 -translate-y-2" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary -translate-x-2 translate-y-2" />
            </div>

            {/* Section indicator */}
            <div className="fixed bottom-16 right-8 flex flex-col items-end gap-2">
              <Barcode />
              {sections.map((section, index) => (
                <a
                  key={index}
                  href={section.href}
                  className={`font-mono text-xs tracking-widest uppercase transition-colors cursor-pointer ${
                    activeSection === index ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {section.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>



      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <ScrollIndicator />
      </div>

      {/* Side chevrons */}
      
    </section>
  );
};

export default Hero;
