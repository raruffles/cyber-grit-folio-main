import { Mail, Phone, MapPin, ArrowUpRight, Linkedin, Github, Instagram } from 'lucide-react';
import Barcode from './Barcode';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "Rodolfodeoliveirasantos@gmail.com",
      href: "mailto:Rodolfodeoliveirasantos@gmail.com",
    },
    {
      icon: Phone,
      label: "Telefone",
      value: "(12) 98880-1327",
      href: "tel:+5512988801327",
    },
    {
      icon: MapPin,
      label: "Localização",
      value: "São José dos Campos, SP",
      href: null,
    },
  ];

  const socials = [
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Github, label: "GitHub", href: "#" },
    { icon: Instagram, label: "Instagram", href: "#" },
  ];

  return (
    <section id="contato" className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="cyber-line flex-1 max-w-[100px]" />
          <h2 className="font-display text-4xl md:text-5xl tracking-tight">
            VAMOS <span className="text-outline-thin">CRIAR</span> JUNTOS
          </h2>
          <div className="cyber-line flex-1" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - CTA */}
          <div className="space-y-8">
            <div className="cyber-border p-8 bg-foreground text-background">
              <h3 className="font-display text-2xl tracking-widest uppercase mb-4">
                Pronto para o Futuro?
              </h3>
              <p className="font-body text-background/80 leading-relaxed mb-6">
                Estou sempre em busca de novos desafios e oportunidades para criar experiências digitais que fazem a diferença. Se você tem um projeto em mente, vamos conversar.
              </p>
              <a 
                href="mailto:Rodolfodeoliveirasantos@gmail.com"
                className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 font-display text-sm tracking-widest uppercase transition-all hover:bg-background hover:text-foreground group"
              >
                Iniciar Conversa
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              {contactInfo.map((item, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 cyber-border flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display text-xs tracking-widest uppercase text-muted-foreground">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a 
                        href={item.href}
                        className="font-body hover:text-primary transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-body">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Visual Element */}
          <div className="relative flex items-center justify-center">
            <div className="relative">
              {/* Large decorative text */}
              <div className="font-display text-[180px] font-black leading-none text-outline opacity-20 select-none">
                UX
              </div>
              
              {/* Overlay content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="font-mono text-xs tracking-widest uppercase text-muted-foreground mb-4">
                  Redes Sociais
                </p>
                <div className="flex gap-4">
                  {socials.map((social, i) => (
                    <a
                      key={i}
                      href={social.href}
                      className="w-14 h-14 cyber-border flex items-center justify-center hover:bg-foreground hover:text-background transition-colors group"
                      aria-label={social.label}
                    >
                      <social.icon className="w-6 h-6" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Corner decorations */}
              <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-primary" />
              <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-primary" />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-24 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="font-display text-xl font-bold">RL</span>
              <span className="font-mono text-xs text-muted-foreground">
                © 2026 Rodolfo santos. Todos os direitos reservados.
              </span>
            </div>
            
            <Barcode code="PORTFOLIO--2026" />

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
