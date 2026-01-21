import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Header from '../components/Header';
import { Link } from 'react-router-dom';

const ProjectDetail = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Fixed Header */}
      <Header />

      {/* Header */}
      <header className="border-b border-border pt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <a href="/" className="flex items-center gap-2 font-mono text-sm hover:text-primary transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Voltar ao portfólio
            </a>
            <div className="text-right">
              <p className="font-mono text-xs text-muted-foreground">5 meses • 2023</p>
              <p className="font-mono text-xs text-primary">Projeto Social Independente</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-6xl md:text-8xl tracking-tight mb-6">
              Mais Solidário
            </h1>
            <p className="font-body text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Democratizando o acesso à educação superior
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <span className="px-4 py-2 bg-primary text-primary-foreground rounded-full font-mono text-sm">
                Educação
              </span>
              <span className="px-4 py-2 bg-primary text-primary-foreground rounded-full font-mono text-sm">
                Inclusão Digital
              </span>
              <span className="px-4 py-2 bg-primary text-primary-foreground rounded-full font-mono text-sm">
                UX para Impacto Social
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-4xl md:text-5xl tracking-tight mb-16">
              Mais Solidário
            </h2>
            
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h3 className="font-display text-2xl mb-6">O Problema</h3>
                <h4 className="font-display text-lg mb-4">O que não estava funcionando?</h4>
                <p className="font-body text-muted-foreground leading-relaxed mb-8">
                  Estudantes de baixa renda enfrentavam barreiras significativas para encontrar e se candidatar a bolsas de estudo, com um processo confuso e desmotivador.
                </p>
                
                <h4 className="font-display text-lg mb-4">Principais Problemas Identificados</h4>
                <ul className="font-body text-muted-foreground space-y-2 mb-8">
                  <li>• Navegação complexa dificultava a localização de bolsas</li>
                  <li>• Falta de consistência visual gerava desconfiança</li>
                  <li>• Pouco foco no usuário, priorizando informações sobre experiência</li>
                </ul>
                
                <h4 className="font-display text-lg mb-4">Impacto no Negócio</h4>
                <p className="font-body text-muted-foreground leading-relaxed mb-8">
                  Taxa de abandono de 68% no funil de candidatura, com usuários desistindo antes de completar a inscrição.
                </p>
                
                <blockquote className="border-l-4 border-primary pl-6 italic text-muted-foreground">
                  "Eu encontrava as bolsas, mas o processo era tão complicado que desistia no meio." — Maria, 19 anos, estudante
                </blockquote>
              </div>
              
              <div>
                <h3 className="font-display text-2xl mb-6">Pesquisa & Descoberta</h3>
                <h4 className="font-display text-lg mb-4">Entendendo o problema</h4>
                <h5 className="font-display text-base mb-2">Perguntas Norteadoras</h5>
                <ul className="font-body text-muted-foreground space-y-1 mb-6">
                  <li>• O que não é o ideal no momento?</li>
                  <li>• Quem são as pessoas usuárias?</li>
                  <li>• O que torna uma plataforma de bolsas realmente acessível?</li>
                  <li>• Quais são as necessidades e expectativas das pessoas usuárias?</li>
                </ul>
                
                <h5 className="font-display text-base mb-2">Métodos Utilizados</h5>
                <ul className="font-body text-muted-foreground space-y-1 mb-6">
                  <li>• 6+ reuniões com stakeholders</li>
                  <li>• Pesquisa CSD (Certezas, Suposições, Dúvidas)</li>
                  <li>• Entrevistas com 12 estudantes</li>
                  <li>• Análise de 3 concorrentes diretos</li>
                  <li>• Testes de usabilidade com protótipos</li>
                  <li>• Leitura de artigos sobre educação</li>
                </ul>
                
                <h5 className="font-display text-base mb-2">Principais Descobertas</h5>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">1</span>
                    <p className="font-body text-muted-foreground">Navegação complexa era a principal causa de abandono</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">2</span>
                    <p className="font-body text-muted-foreground">Falta de consistência visual gerava desconfiança</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">3</span>
                    <p className="font-body text-muted-foreground">Usuários precisavam de orientação, não apenas informação</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personas Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-4xl md:text-5xl tracking-tight mb-16">
              Personas
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-2xl font-bold text-primary-foreground">
                  J
                </div>
                <h3 className="font-display text-2xl">Joana</h3>
                <p className="font-body text-muted-foreground">Estudante bolsista, 22 anos</p>
                
                <div>
                  <h4 className="font-display text-lg mb-3">Dores</h4>
                  <ul className="font-body text-muted-foreground space-y-2">
                    <li>• Não consegue comparar bolsas facilmente</li>
                    <li>• Sente-se perdida no processo de inscrição</li>
                    <li>• Desconfia de plataformas com visual amador</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-display text-lg mb-3">Objetivos</h4>
                  <ul className="font-body text-muted-foreground space-y-2">
                    <li>• Encontrar bolsa que caiba no orçamento</li>
                    <li>• Completar candidatura sem dúvidas</li>
                    <li>• Sentir segurança de que não terá dívidas</li>
                  </ul>
                </div>
                
                <blockquote className="border-l-4 border-primary pl-6 italic text-muted-foreground mt-6">
                  "Sonho em me formar sem deixar minha família endividada."
                </blockquote>
              </div>
              
              <div className="space-y-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-2xl font-bold text-primary-foreground">
                  P
                </div>
                <h3 className="font-display text-2xl">Pedro</h3>
                <p className="font-body text-muted-foreground">Em transição de carreira, 28 anos</p>
                
                <div>
                  <h4 className="font-display text-lg mb-3">Dores</h4>
                  <ul className="font-body text-muted-foreground space-y-2">
                    <li>• Pouco tempo para pesquisar opções</li>
                    <li>• Precisa de informações claras e rápidas</li>
                    <li>• Não sabe por onde começar</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-display text-lg mb-3">Objetivos</h4>
                  <ul className="font-body text-muted-foreground space-y-2">
                    <li>• Recolocação profissional através de nova formação</li>
                    <li>• Processo eficiente que respeite seu tempo</li>
                    <li>• Clareza sobre custos e benefícios</li>
                  </ul>
                </div>
                
                <blockquote className="border-l-4 border-primary pl-6 italic text-muted-foreground mt-6">
                  "Preciso de algo que me mostre exatamente o que fazer, passo a passo."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-4xl md:text-5xl tracking-tight mb-16">
              Solução
            </h2>
            
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h3 className="font-display text-2xl mb-6">Processo e Decisões</h3>
                <p className="font-body text-muted-foreground leading-relaxed mb-8">
                  Redesenhar completamente a arquitetura da informação e criar uma experiência de busca guiada, onde o usuário é conduzido pelo processo ao invés de abandonado em um mar de opções.
                </p>
                
                <h4 className="font-display text-lg mb-4">Iterações</h4>
                <div className="space-y-6">
                  <div>
                    <h5 className="font-display text-base text-primary mb-2">V1</h5>
                    <p className="font-body text-muted-foreground">Wireframes de baixa fidelidade focando na estrutura</p>
                    <p className="font-body text-sm text-muted-foreground mt-1">Decisão: Testamos com 5 usuários e descobrimos que o formulário de busca era intimidador</p>
                  </div>
                  <div>
                    <h5 className="font-display text-base text-primary mb-2">V2</h5>
                    <p className="font-body text-muted-foreground">Simplificação para wizard step-by-step</p>
                    <p className="font-body text-sm text-muted-foreground mt-1">Decisão: Usuários completaram a busca, mas tinham dificuldade em comparar resultados</p>
                  </div>
                  <div>
                    <h5 className="font-display text-base text-primary mb-2">V3</h5>
                    <p className="font-body text-muted-foreground">Cards comparativos com hierarquia visual clara</p>
                    <p className="font-body text-sm text-muted-foreground mt-1">Decisão: Task completion rate subiu de 32% para 89% nos testes</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-display text-2xl mb-6">Decisões de Design Justificadas</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-display text-lg mb-2">Paleta azul-verde como cor principal</h4>
                    <p className="font-body text-muted-foreground">Por quê? Transmite segurança e estabilidade, essenciais para um projeto educacional onde usuários precisam confiar antes de investir.</p>
                  </div>
                  <div>
                    <h4 className="font-display text-lg mb-2">Assistente de busca orientada</h4>
                    <p className="font-body text-muted-foreground">Por quê? Reduz a carga cognitiva ao guiar o usuário passo-a-passo, ao invés de exibir todos os filtros de uma vez.</p>
                  </div>
                  <div>
                    <h4 className="font-display text-lg mb-2">Depoimentos integrados ao fluxo</h4>
                    <p className="font-body text-muted-foreground">Por quê? Social proof no momento de decisão aumenta conversão, baseado em estudos de comportamento do consumidor.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Branding Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-4xl md:text-5xl tracking-tight mb-16">
              Branding & Design System
            </h2>
            
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h3 className="font-display text-2xl mb-6">Rebranding Estratégico</h3>
                <p className="font-body text-muted-foreground leading-relaxed mb-8">
                  A transformação da experiência do usuário não seria completa sem uma nova identidade visual. O Mais Solidário precisava comunicar propósito, acolhimento e estabilidade.
                </p>
                
                <h4 className="font-display text-lg mb-4">Paleta de Cores</h4>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-[#1B8C78] rounded-full"></div>
                    <div>
                      <p className="font-display text-sm">Azul Celestial (#1B8C78)</p>
                      <p className="font-body text-xs text-muted-foreground">Segurança, estabilidade, profissionalismo</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-[#18A085] rounded-full"></div>
                    <div>
                      <p className="font-display text-sm">Verde Renovação</p>
                      <p className="font-body text-xs text-muted-foreground">Crescimento, novas possibilidades</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-[#F97316] rounded-full"></div>
                    <div>
                      <p className="font-display text-sm">Laranja Energia</p>
                      <p className="font-body text-xs text-muted-foreground">Contraste, destaque, otimismo</p>
                    </div>
                  </div>
                </div>
                
                <h4 className="font-display text-lg mb-4">Tipografia</h4>
                <div className="space-y-2">
                  <p className="font-body text-muted-foreground">Poppins: Títulos e textos principais, geometria limpa e legibilidade</p>
                  <p className="font-body text-muted-foreground">Inter: Textos corridos, suavidade e fluidez</p>
                </div>
              </div>
              
              <div>
                <h3 className="font-display text-2xl mb-6">UI Kit & Componentes</h3>
                <p className="font-body text-muted-foreground leading-relaxed mb-8">
                  Desenvolvido um sistema completo baseado no Atomic Design, com componentes modulares e reutilizáveis para escalabilidade futura.
                </p>
                
                <h4 className="font-display text-lg mb-4">Novos Tipos de Cards</h4>
                <div className="space-y-6">
                  <div className="border border-border p-4 rounded-lg">
                    <h5 className="font-display text-base mb-2">🏆 Card "Empregabilidade e Pesquisas"</h5>
                    <p className="font-body text-sm text-muted-foreground">Destaca cursos com alto índice de contratação, inclui selo visual e descrições como "Alta empregabilidade" ou "Tendência de crescimento".</p>
                  </div>
                  <div className="border border-border p-4 rounded-lg">
                    <h5 className="font-display text-base mb-2">📈 Card "Mais Buscados"</h5>
                    <p className="font-body text-sm text-muted-foreground">Baseado em dados internos, destaca cursos populares com função de gerar prova social e reduzir indecisão.</p>
                  </div>
                </div>
                
                <p className="font-body text-muted-foreground mt-6">
                  Estes cards transmitem valor imediato e ajudam usuários a perceber o retorno prático da escolha.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-4xl md:text-5xl tracking-tight mb-16">
              Resultados
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">-40%</div>
                <p className="font-body text-muted-foreground">Tempo médio de inscrição</p>
                <p className="font-body text-sm text-muted-foreground mt-1">Redução significativa no tempo necessário para completar candidaturas</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">+20%</div>
                <p className="font-body text-muted-foreground">Taxa de retenção percebida</p>
                <p className="font-body text-sm text-muted-foreground mt-1">Aumento na percepção de valor e confiança da plataforma</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">+40%</div>
                <p className="font-body text-muted-foreground">Conclusão de tarefas</p>
                <p className="font-body text-sm text-muted-foreground mt-1">Comparando testes de usabilidade antes/depois do redesign (n=24 usuários)</p>
              </div>
            </div>
            
            <p className="font-body text-muted-foreground text-center mb-8">
              Base sólida para crescimento futuro e expansão da plataforma educacional.
            </p>
            
            <blockquote className="border-l-4 border-primary pl-6 italic text-muted-foreground max-w-2xl mx-auto mb-16">
              "Finalmente consegui encontrar uma bolsa que cabe no meu bolso. O site me guiou em tudo."
            </blockquote>
            
            <div className="flex items-center justify-center gap-2 mb-8">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-lg font-bold text-primary-foreground">
                A
              </div>
              <div>
                <p className="font-display text-lg">Ana Carolina</p>
                <p className="font-body text-sm text-muted-foreground">Bolsista aprovada</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reflection Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-4xl md:text-5xl tracking-tight mb-16">
              Reflexão
            </h2>
            
            <h3 className="font-display text-2xl mb-8">O que aprendi?</h3>
            <ul className="font-body text-muted-foreground space-y-4 max-w-2xl mx-auto text-left">
              <li>• Simplicidade vence complexidade: menos opções na tela = mais conversões</li>
              <li>• Testes com usuários reais revelaram problemas que não víamos internamente</li>
              <li>• O rebranding não era um 'nice to have' - era essencial para construir confiança</li>
              <li>• A combinação de pesquisa aprofundada e design iterativo leva a soluções robustas</li>
              <li>• Componentes modulares facilitam manutenção e escalabilidade futura</li>
            </ul>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-16">
              <Link 
                to="/#trabalhos"
                className="cyber-border bg-foreground text-background px-8 py-3 font-display text-sm tracking-widest uppercase transition-all hover:bg-primary hover:text-primary-foreground flex items-center gap-2"
              >
                Ver outros projetos
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link 
                to="/#contato"
                className="cyber-border px-8 py-3 font-display text-sm tracking-widest uppercase transition-all hover:bg-foreground hover:text-background"
              >
                Entrar em contato
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;