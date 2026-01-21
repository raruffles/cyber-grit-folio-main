import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Projects = () => {
  const projects = [
    {
      id: "01",
      title: "MAIS SOLIDÁRIO",
      category: "Projeto Social • Educação",
      description: "Plataforma que conecta estudantes de baixa renda a bolsas de estudo de forma acessível e segura. Redesign completo com foco em inclusão digital e experiência do usuário.",
      tags: ["UX Research", "UI Design", "Branding", "Mobile First"],
      impact: "Simplificação elevou conclusão de tarefas em 40%",
      year: "2023",
    },
    {
      id: "02",
      title: "GUUH SC",
      category: "Branding • Cultura de Rua",
      description: "Projeto de UX/UI e branding inspirado na pichação e cultura de rua. Foco em conversão e identidade visual única que conecta com o público jovem.",
      tags: ["Branding", "UX/UI", "Conversão", "Visual Identity"],
      impact: "Identidade visual que reflete a essência da cultura urbana",
      year: "2024",
    },
    {
      id: "03",
      title: "ENTREMENTES",
      category: "UX/UI • Retenção",
      description: "Projeto focado em melhorar a retenção de usuários através de uma experiência mais envolvente e intuitiva. Redesign de jornada com base em dados comportamentais.",
      tags: ["UX/UI", "Retention", "User Research", "Analytics"],
      impact: "Melhoria significativa esperada na retenção de usuários",
      year: "2025",
    },
  ];

  return (
    <section id="trabalhos" className="py-24 relative bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="cyber-line flex-1 max-w-[100px]" />
          <h2 className="font-display text-4xl md:text-5xl tracking-tight">
            TRABALHOS <span className="text-outline-thin">SELECIONADOS</span>
          </h2>
          <div className="cyber-line flex-1" />
        </div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            project.id === "01" ? (
              <Link key={project.id} to="/project/mais-solidario">
                <article 
                  className="group cyber-border bg-background p-8 hover:bg-foreground transition-colors duration-300 cursor-pointer"
                >
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* Number */}
                <div className="lg:col-span-1">
                  <span className="font-display text-5xl font-bold text-primary group-hover:text-background transition-colors">
                    {project.id}
                  </span>
                </div>

                {/* Content */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-muted-foreground group-hover:text-background/60 transition-colors uppercase">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-primary group-hover:text-background transition-colors">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl md:text-4xl tracking-tight group-hover:text-background transition-colors flex items-center gap-4">
                    {project.title}
                    <ArrowUpRight className={`w-8 h-8 text-foreground group-hover:text-background transition-colors ${
                      project.id === "01" || project.title === "GUUH SC" || project.title === "ENTREMENTES" ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`} />
                  </h3>

                  <p className="text-muted-foreground group-hover:text-background/70 transition-colors font-body leading-relaxed max-w-2xl">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.tags.map((tag, i) => (
                      <span 
                        key={i}
                        className="border border-current px-3 py-1 text-xs font-mono uppercase group-hover:border-background/50 group-hover:text-background transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Impact */}
                <div className="lg:col-span-4">
                  <div className="h-full flex flex-col justify-between">
                    <div>
                      <span className="font-display text-xs tracking-widest uppercase text-muted-foreground group-hover:text-background/60 transition-colors">
                        Impacto
                      </span>
                      <p className="font-body text-sm mt-2 group-hover:text-background transition-colors">
                        {project.impact}
                      </p>
                    </div>

                    {/* Decorative */}
                    <div className="flex justify-end mt-8">
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div 
                            key={i}
                            className={`w-2 h-2 ${i <= index ? 'bg-primary group-hover:bg-background' : 'border border-current group-hover:border-muted-foreground'} transition-colors`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
              </Link>
            ) : (
              <article 
                key={project.id}
                className="group cyber-border bg-background p-8 hover:bg-foreground transition-colors duration-300 cursor-pointer"
              >
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  {/* Number */}
                  <div className="lg:col-span-1">
                    <span className="font-display text-5xl font-bold text-primary group-hover:text-background transition-colors">
                      {project.id}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs text-muted-foreground group-hover:text-background/60 transition-colors uppercase">
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-primary group-hover:text-background transition-colors">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="font-display text-3xl md:text-4xl tracking-tight group-hover:text-background transition-colors flex items-center gap-4">
                      {project.title}
                      <ArrowUpRight className={`w-8 h-8 text-foreground group-hover:text-background transition-colors ${
                        project.id === "01" || project.title === "GUUH SC" || project.title === "ENTREMENTES" ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`} />
                    </h3>

                    <p className="text-muted-foreground group-hover:text-background/70 transition-colors font-body leading-relaxed max-w-2xl">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 pt-4">
                      {project.tags.map((tag, i) => (
                        <span 
                          key={i}
                          className="border border-current px-3 py-1 text-xs font-mono uppercase group-hover:text-background transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Impact */}
                  <div className="lg:col-span-4">
                    <div className="h-full flex flex-col justify-between">
                      <div>
                        <span className="font-display text-xs tracking-widest uppercase text-muted-foreground group-hover:text-background/60 transition-colors">
                          Impacto
                        </span>
                        <p className="font-body text-sm mt-2 group-hover:text-background transition-colors">
                          {project.impact}
                        </p>
                      </div>

                      {/* Decorative */}
                      <div className="flex justify-end mt-8">
                        <div className="flex gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <div 
                              key={i}
                              className={`w-2 h-2 ${i <= index ? 'bg-primary group-hover:bg-background' : 'border border-current group-hover:border-muted-foreground'} transition-colors`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )
          ))}
        </div>

        {/* View All CTA */}
        <div className="flex justify-center mt-16">
          <button className="cyber-border bg-foreground text-background px-12 py-4 font-display text-sm tracking-widest uppercase transition-all hover:bg-primary hover:text-primary-foreground group flex items-center gap-4">
            Ver Mais Projetos
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
