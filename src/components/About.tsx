const About = () => {
  const skills = [
    { category: "Ferramentas", items: ["Figma", "Adobe XD", "Sketch", "Framer"] },
    { category: "Processo", items: ["Design Thinking", "Double Diamond", "Lean UX"] },
    { category: "Técnico", items: ["Prototipação", "UI Design", "Design Systems"] },
    { category: "Research", items: ["User Research", "Testes A/B", "Analytics"] },
  ];

  const stats = [
    { value: "+100", label: "Usuários Semanais", description: "Suporte e escuta ativa" },
    { value: "40%", label: "Aumento", description: "Em conclusão de tarefas" },
    { value: "20%", label: "Agilidade", description: "Otimização de fluxos" },
  ];

  return (
    <section id="sobre" className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="cyber-line flex-1 max-w-[100px]" />
          <h2 className="font-display text-4xl md:text-5xl tracking-tight">
            <span className="text-outline-thin">SOBRE</span> MIM
          </h2>
          <div className="cyber-line flex-1" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Bio */}
          <div className="space-y-8">
            <div className="cyber-border p-8 bg-card">
              <p className="text-lg leading-relaxed text-foreground font-body">
                Sou <strong>Rodolfo Santos</strong>, Designer de Produto apaixonado por criar experiências que conectam pessoas e geram impacto. Para mim, o design é a estratégia aplicada à empatia.
              </p>
              <p className="text-muted-foreground mt-4 font-body">
                Atuo na intersecção entre Web Design, UX/UI e Prototipação, buscando a transformação em cada projeto. Foco em soluções digitais centradas no usuário com impacto real e mensurável.
              </p>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 cyber-border flex items-center justify-center">
                <span className="font-display text-xl">📍</span>
              </div>
              <div>
                <p className="font-display text-sm tracking-widest uppercase">Localização</p>
                <p className="text-muted-foreground font-body">São José dos Campos, SP - Brasil</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className="cyber-border p-4 text-center bg-card hover:bg-primary hover:text-primary-foreground transition-colors group">
                  <p className="font-display text-3xl font-bold text-primary group-hover:text-primary-foreground">
                    {stat.value}
                  </p>
                  <p className="font-display text-xs tracking-widest uppercase mt-2">
                    {stat.label}
                  </p>
                  <p className="text-xs text-muted-foreground group-hover:text-primary-foreground/70 mt-1 font-body">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Skills */}
          <div className="space-y-6">
            <h3 className="font-display text-2xl tracking-widest uppercase mb-8">
              Jornada Profissional
            </h3>
            
            {skills.map((skillGroup, i) => (
              <div key={i} className="group">
                <div className="flex items-center gap-4 mb-3">
                  <span className="font-mono text-xs text-primary">0{i + 1}</span>
                  <h4 className="font-display text-sm tracking-widest uppercase">
                    {skillGroup.category}
                  </h4>
                  <div className="cyber-line-accent flex-1" />
                </div>
                <div className="flex flex-wrap gap-2 pl-8">
                  {skillGroup.items.map((item, j) => (
                    <span 
                      key={j} 
                      className="cyber-border px-4 py-2 text-sm font-body hover:bg-foreground hover:text-background transition-colors cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* Decorative element */}
            <div className="pt-8 flex items-center gap-4">
              <div className="flex gap-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div 
                    key={i} 
                    className="w-1 bg-foreground"
                    style={{ height: `${Math.random() * 20 + 10}px` }}
                  />
                ))}
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                Design Systems • Prototipagem • Web/Mobile
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
